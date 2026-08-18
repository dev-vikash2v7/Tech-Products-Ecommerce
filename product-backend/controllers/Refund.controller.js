import Refund from "../models/Refund.model.js";

// Create a new refund
const createRefund = async (req, res) => {
  try {
    const { transactionId, refundAmount, reason, requestedBy } = req.body;

    const refund = new Refund({
      transactionId,
      refundAmount,
      reason,
      requestedBy,
    });

    const savedRefund = await refund.save();
    res.status(201).json(savedRefund);
  } catch (error) {
    res
      .status(400)
      .json({ message: "Error creating refund", error: error.message });
  }
};

// Get all refunds
const getAllRefunds = async (req, res) => {
  try {
    const refunds = await Refund.find()
      .populate({
        path: "transactionId",
        populate: {
          path: "productId",
          populate : {
            path: "userId",
            model: "Users",
          }
        },
      })
      .populate("requestedBy");
    res.status(200).json(refunds);
  } catch (error) {
    res
      .status(500)
      .json({ message: "Error fetching refunds", error: error.message });
  }
};

// Get a single refund by ID
const getRefundById = async (req, res) => {
  try {
    const refund = await Refund.findById(req.params.id)
      .populate({
        path: "transactionId",
        populate: {
          path: "productId",
          model: "Products",
        },
      })
      .populate("requestedBy");
    if (!refund) {
      return res.status(404).json({ message: "Refund not found" });
    }
    res.status(200).json(refund);
  } catch (error) {
    res
      .status(500)
      .json({ message: "Error fetching refund", error: error.message });
  }
};

// Update a refund's status
const updateRefundStatus = async (req, res) => {
  try {
    const { status } = req.body;

    const updatedRefund = await Refund.findByIdAndUpdate(
      req.params.id,
      { status, updatedAt: new Date() },
      { new: true }
    )
      .populate({
        path: "transactionId",
        populate: {
          path: "productId",
          model: "Products",
        },
      })
      .populate("requestedBy");

    if (!updatedRefund) {
      return res.status(404).json({ message: "Refund not found" });
    }

    res.status(200).json(updatedRefund);
  } catch (error) {
    res
      .status(500)
      .json({ message: "Error updating refund status", error: error.message });
  }
};

// Delete a refund
const deleteRefund = async (req, res) => {
  try {
    const refund = await Refund.findByIdAndDelete(req.params.id);
    if (!refund) {
      return res.status(404).json({ message: "Refund not found" });
    }
    res.status(200).json({ message: "Refund deleted successfully" });
  } catch (error) {
    res
      .status(500)
      .json({ message: "Error deleting refund", error: error.message });
  }
};

export {
  createRefund,
  getAllRefunds,
  getRefundById,
  updateRefundStatus,
  deleteRefund,
};
