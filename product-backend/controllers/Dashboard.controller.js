import User from "../models/User.model.js";
import Product from "../models/Product.model.js";
import Transaction from "../models/Transaction.model.js";
import Refund from "../models/Refund.model.js";
import { success, error } from "../constants.js";

const getDashboardData = async (req, res) => {
  try {
    const userCount = await User.countDocuments();
    const productCount = await Product.countDocuments();
    const transactionCount = await Transaction.countDocuments();
    const refundCount = await Refund.countDocuments();

    const recentTransactions = await Transaction.find()
      .sort({ createdAt: -1 })
      .limit(5)
      .populate("productId")
      .populate("buyerId");

    const recentRefunds = await Refund.find()
      .sort({ createdAt: -1 })
      .limit(5)
      .populate("transactionId")
      .populate("requestedBy");

    res.status(200).json({
      userCount,
      productCount,
      transactionCount,
      refundCount,
      recentTransactions,
      recentRefunds,
    });
  } catch (err) {
    res.status(500).json({
      message: error.INTERNAL_SERVER_ERROR,
    });
  }
};

export { getDashboardData };
