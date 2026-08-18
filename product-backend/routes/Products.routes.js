import express from "express";

import {
  createNewProduct,
  editProduct,
  getAllProducts,
  deleteProduct,
  getMyProducts,
  getProductsByCategory,
  updateProduct,
  updateProductBought,
  getUserProducts,
  writeIssue
} from "../controllers/Products.controller.js";

import { verifyToken } from "../middlewares/Token.js";

const productRouter = express.Router();

// Routes

productRouter.get("/", verifyToken, getAllProducts);
productRouter.get("/cat/:category", verifyToken, getProductsByCategory);
productRouter.get("/my", verifyToken, getMyProducts);
productRouter.get("/user/:userId", getUserProducts);

productRouter.post("/", verifyToken, createNewProduct);
productRouter.post("/:productId", verifyToken, editProduct);
productRouter.post("/update/:productId", verifyToken, updateProduct);
productRouter.post(
  "/update_bought/:productId",
  verifyToken,
  updateProductBought
);
productRouter.delete("/:productId", verifyToken, deleteProduct);
productRouter.post("/issue",verifyToken, writeIssue);

export default productRouter;
