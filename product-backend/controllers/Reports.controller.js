import User from "../models/User.model.js";
import Product from "../models/Product.model.js";
import Transaction from "../models/Transaction.model.js";
import Refund from "../models/Refund.model.js";
import { error, success } from "../constants.js";

// Get user activity by date range
const getUserEngagementByDateRange = async (req, res) => {
  try {
    const { startDate, endDate } = req.query;

    // Convert the start and end date strings to Date objects
    const start = new Date(startDate);
    const end = new Date(endDate);

    // Fetch users who were created within the specified date range
    const userActivity = await User.find({
      createdAt: { $gte: start, $lte: end },
    }).select("firstName lastName createdAt");

    res.json(userActivity);
  } catch (error) {
    res.status(500).json({ error: "An error occurred." });
  }
};

const exportUserEngagementReport = async (req, res) => {
  try {
    const { startDate, endDate } = req.query;

    // Fetch user activity data within the specified date range
    const userActivity = await User.find({
      createdAt: { $gte: new Date(startDate), $lte: new Date(endDate) },
    }).select("firstName lastName createdAt");

    // Convert user activity data to CSV format
    const csvData = [];
    csvData.push(["First Name", "Last Name", "Created At"]);
    userActivity.forEach((user) => {
      csvData.push([user.firstName, user.lastName, user.createdAt]);
    });

    // Generate a unique filename for the CSV export
    const timestamp = new Date().toISOString().replace(/:/g, "-");
    const csvFilename = `user_engagement_report_${timestamp}.csv`;

    // Write CSV data to a temporary file
    const tempFilePath = `./temp/${csvFilename}`;
    const tempStream = fs.createWriteStream(tempFilePath);
    csvData.forEach((row) => {
      tempStream.write(row.join(",") + "\n");
    });
    tempStream.end();

    // Serve the generated CSV file for download
    res.setHeader("Content-Disposition", `attachment; filename=${csvFilename}`);
    fs.createReadStream(tempFilePath).pipe(res);

    // Clean up: Delete the temporary CSV file after serving
    tempStream.on("finish", () => {
      fs.unlink(tempFilePath, (err) => {
        if (err) console.error("Error deleting temporary CSV file:", err);
      });
    });
  } catch (error) {
    res.status(500).json({ error: "An error occurred." });
  }
};

const topSellingProductsReport = async (req, res) => {
  try {
    const products = await Product.find();
    const productSales = [];

    for (const product of products) {
      const sales = await Transaction.find({
        productId: product._id,
        status: "completed",
      });

      const totalSales = sales.length;

      productSales.push({
        product: product.title,
        totalSales,
      });
    }

    productSales.sort((a, b) => b.totalSales - a.totalSales);

    res.status(200).json(productSales);
  } catch (err) {
    res.status(500).json({
      message: error.INTERNAL_SERVER_ERROR,
    });
  }
};

const getRefundReport = async (req, res) => {
  try {
    const refunds = await Refund.find()
      .populate({
        path: "transactionId",
        populate: {
          path: "productId",
          model: "Products",
        },
      })
      .populate("requestedBy");

    const refundReport = refunds.map((refund) => ({
      refundId: refund._id,
      productName: refund.transactionId.productId.title,
      refundAmount: refund.refundAmount,
      reason: refund.reason,
      status: refund.status,
      requestedBy:
        refund.requestedBy.firstName + " " + refund.requestedBy.lastName,
      createdAt: refund.createdAt,
    }));

    res.status(200).json(refundReport);
  } catch (err) {
    res.status(500).json({
      message: error.INTERNAL_SERVER_ERROR,
    });
  }
};

export {
  getUserEngagementByDateRange,
  exportUserEngagementReport,
  topSellingProductsReport,
  getRefundReport,
};
