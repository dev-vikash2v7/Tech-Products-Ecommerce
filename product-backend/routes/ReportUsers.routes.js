import { Router } from "express";
import {
  getRefundReport,
  getUserEngagementByDateRange,
  topSellingProductsReport,
  exportUserEngagementReport,
} from "../controllers/ReportUsers.controller.js"; // Import your report controller functions

const reportUsersRouter = Router();

reportUsersRouter.get("/refund-report", getRefundReport);
reportUsersRouter.get("/user-engagement", getUserEngagementByDateRange);
reportUsersRouter.get("/top-selling-products", topSellingProductsReport);
reportUsersRouter.get("/export-user-engagemenmt", exportUserEngagementReport);

export default reportUsersRouter;
