import express from "express";

import {
  createNewProduct,
  editProduct,
  getAllProducts,
  deleteProduct,
  getMyProducts,
  getProductsByCategory,
  updateProduct,
} from "../controllers/Products.controller.js";

import { verifyToken } from "../middlewares/Token.js";

const productRouter = express.Router();

// Routes

productRouter.get("/", verifyToken, getAllProducts);
productRouter.get("/cat/:category", verifyToken, getProductsByCategory);
productRouter.get("/my", verifyToken, getMyProducts);

productRouter.post("/", verifyToken, createNewProduct);
productRouter.post("/:productId", verifyToken, editProduct);
productRouter.post("/update/:productId", verifyToken, updateProduct);

productRouter.delete("/:productId", verifyToken, deleteProduct);

export default productRouter;
