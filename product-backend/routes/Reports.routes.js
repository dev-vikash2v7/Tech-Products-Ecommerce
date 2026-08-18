import { Router } from "express";
const reportsRouter = Router();
import {
  exportUserEngagementReport,
  getRefundReport,
  getUserEngagementByDateRange,
  topSellingProductsReport,
} from "../controllers/Reports.controller.js";

reportsRouter.get("/refund-report", getRefundReport);
reportsRouter.get("/user-engagement", getUserEngagementByDateRange);
reportsRouter.get("/top-selling-products", topSellingProductsReport);
reportsRouter.get("/export-user-engagemenmt", exportUserEngagementReport);

export default reportsRouter;
