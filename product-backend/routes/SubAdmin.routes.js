import express from "express";

import {
  getAllSubAdmins,
  createSubAdmin,
  updateSubAdminPermissions,
  deleteSubAdmin,
  getSubAdminById,
} from "../controllers/SubAdmin.controller.js";

const subAdminRouter = express.Router();

subAdminRouter.get("/", getAllSubAdmins);
subAdminRouter.post("/", createSubAdmin);
subAdminRouter.put("/:id", updateSubAdminPermissions);
subAdminRouter.delete("/:id", deleteSubAdmin);
subAdminRouter.get("/:subAdminId", getSubAdminById);

export default subAdminRouter;
