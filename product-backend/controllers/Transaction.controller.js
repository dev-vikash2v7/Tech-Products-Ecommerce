// controllers/Transaction.controller.js
import Transaction from "../models/Transaction.model.js";
import { success, error } from "../constants.js";

const  createTransaction = async (req, res) => {
  try {
    const { productId, amount, currency  } = req.body;
    const buyerId = req.user; // Assuming you have a user authentication system

    const newTransaction = new Transaction({
      productId,
      buyerId ,
      amount,
      currency,
    
    });

    await newTransaction.save();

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
      .populate({
        path: "productId",
        populate: {
          path: "userId",
          model: "Users",
        },
      })
      .populate("buyerId");



    res.status(200).json(transactions);
  } catch (err) {
    res.status(500).json({
      message: error.INTERNAL_SERVER_ERROR,
    });
  }
};

const getMyTransactions = async (req, res) => {
  try {
    const transactions = await Transaction.find({
      buyerId: req?.user,
    }).populate("productId");

    res.status(200).json({ transactions, success: true });
  } catch (err) {
    res.status(500).json({
      message: error.INTERNAL_SERVER_ERROR,
    });
  }
};


const getUserTransactions = async (req, res) => {
  try {

    const { userId } = req.params
    const transactions = await Transaction.find({
      buyerId: userId,
    }).populate("productId");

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






const getDailyTransactions = async (req, res) => {
  
  try{


 const aggregate = Transaction.aggregate([
  {
    $group: {
      _id: { 
        year: { $year: '$date' },
        month: { $month: '$date' },
        day: { $dayOfMonth: '$date' },
     },
    
      amount: { $sum: '$amount' },
    },
  },
  
  {
    $project: {
  
      date_of_transaction: {
        $dateToString: {
          format: '%Y-%m-%d',
          date: {
            $dateFromParts: {
              year: '$_id.year',
              month: '$_id.month',
              day: '$_id.day',
            },
          },
        },
      },

      amount : 1,
      _id: 0, // Exclude the _id field from the result
    },
  },

  {
    $sort: { date_of_transaction: 1 },
  },
  ])


   const result = await aggregate.exec()

     res.status(200).json( result);
}

catch(err){
      console.error('Error during aggregation:', err);
      res.status(404).json({
        error : err,
      });
}};


const getMonthlyTransactions = async (req, res) => {
  
  try{

    const currentDate = new Date();
    const lastYearStartDate = new Date(currentDate.getFullYear() - 1, currentDate.getMonth(), 1);
    
    // Perform aggregation
  const aggregate =   Transaction.aggregate([
      {
        $match: {
          date: {
            $gte: lastYearStartDate,
            $lt: currentDate,
          },
        },
      },
      {
        $group: {
          _id: { year: { $year: '$date' }, month: { $month: '$date' } },
          total_buyers: { $addToSet: '$buyerId' },
          total_products: { $addToSet: '$productId' },
        },
      },
      {
        $project: {
          _id: 0,
          month: '$_id.month',
          year: '$_id.year',
          total_buyers: { $size: '$total_buyers' },
          total_products: { $size: '$total_products' },
        },
      },
      {
        $sort: { year: 1, month: 1 },
      }])

   const result = await aggregate.exec()

     res.status(200).json( result);
}

catch(err){
      console.error('Error during aggregation:', err);
      res.status(404).json({
        error : err,
      });
}};



export {
  createTransaction,
  getTransactions,
  getMyTransactions,
  updateTransactionStatus,
  deleteTransaction,
  getUserTransactions,
  getMonthlyTransactions,
  getDailyTransactions
  
};
