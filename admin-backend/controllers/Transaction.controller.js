// controllers/Transaction.controller.js
import Transaction from "../models/Transaction.model.js";
import { success, error } from "../constants.js";
import Booking from "../models/Booking.model.js";
import MyClientsModel from "../models/MyClients.model.js";

const createTransaction = async (req, res) => {
  try {
    const user = req.user;

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    const {
      paymentIntent,
      classId,
      belongsTo,
      total,
      reservationName,
      person,
    } = req.body;

    const newTransaction = new Transaction({
      stripeId: paymentIntent.id,
      amount: paymentIntent.amount,
      user: req.user._id,
    });

    await newTransaction.save();

    // Check if the client already exists
    const existingClient = await MyClientsModel.findOne({
      client: req.user._id,
      belongsTo: belongsTo,
    });
    if (!existingClient) {
      // Create a new client
      const newClient = new MyClientsModel({
        client: req.user._id,
        belongsTo: belongsTo,
      });
      await newClient.save();
    }

    const newBooking = new Booking({
      class: classId,
      user: req.user._id,
      transaction: newTransaction._id,
      total: total,
      reservationName: reservationName,
      person: person,
    });

    await newBooking.save();

    user.bookings.push(newBooking._id);

    const index = user.classes.findIndex(
      (item) => item._id.toString() === classId
    );

    if (index === -1) {
      user.classes.push(classId);
    }

    await user.save();

    res.status(201).json({
      newTransaction,
      message: success.TRANSACTION_CREATED,
    });
  } catch (err) {
    console.log(err);
    res.status(500).json({
      message: error.INTERNAL_SERVER_ERROR,
    });
  }
};

const getTransactions = async (req, res) => {
  try {
    const transactions = await Transaction.find()
      .populate("productId")
      .populate("buyerId");
    res.status(200).json(transactions);
  } catch (err) {
    res.status(500).json({
      message: error.INTERNAL_SERVER_ERROR,
    });
  }
};

const updateTransactionStatus = async (req, res) => {
  try {
    const { transactionId } = req.params;
    const { status } = req.body;

    const updatedTransaction = await Transaction.findByIdAndUpdate(
      transactionId,
      { status },
      { new: true }
    );

    if (!updatedTransaction) {
      return res.status(404).json({
        message: error.TRANSACTION_NOT_FOUND,
      });
    }

    res.status(200).json({
      updatedTransaction,
      message: success.TRANSACTION_UPDATED,
    });
  } catch (err) {
    res.status(500).json({
      message: error.INTERNAL_SERVER_ERROR,
    });
  }
};

const deleteTransaction = async (req, res) => {
  try {
    const { transactionId } = req.params;

    const deletedTransaction = await Transaction.findByIdAndDelete(
      transactionId
    );

    if (!deletedTransaction) {
      return res.status(404).json({
        message: error.TRANSACTION_NOT_FOUND,
      });
    }

    res.status(200).json({
      message: success.TRANSACTION_DELETED,
    });
  } catch (err) {
    res.status(500).json({
      message: error.INTERNAL_SERVER_ERROR,
    });
  }
};

export {
  createTransaction,
  getTransactions,
  updateTransactionStatus,
  deleteTransaction,
};
