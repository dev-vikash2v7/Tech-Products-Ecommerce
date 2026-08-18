import express from "express";

import {
  loginAdmin,
  registerAdmin,
  getAllUsers,
  getAllAdmins,
  getUserById,
  blockUser,
  unblockUser,
  getAllProducts,
  createNewProduct,
  deleteProduct,
  editProduct,
  searchProducts,
  filterProducts,
  getProductById,
  getUserSubscriptionById,
  updateUserSubscriptionById,
} from "../controllers/Admin.controller..js";


const adminRouter = express.Router();

// Routes

// adminRouter.post("/token/refresh", refreshToken);

adminRouter.post("/register", registerAdmin);
adminRouter.post("/login", loginAdmin);

adminRouter.get("/users", getAllUsers);
adminRouter.get("/users/:userId", getUserById);
adminRouter.put("/users/:userId/block", blockUser);
adminRouter.put("/users/:userId/unblock", unblockUser);

adminRouter.get("/all", getAllAdmins);

adminRouter.get("/products", getAllProducts);
adminRouter.get("/products/:productId", getProductById);
adminRouter.post("/products", createNewProduct);
adminRouter.put("/products/:productId", editProduct);
adminRouter.delete("/products/:productId", deleteProduct);
adminRouter.get("/products/search", searchProducts);
adminRouter.get("/products/filter", filterProducts);

adminRouter.put("/user/:userId/updateUserSubscription", updateUserSubscriptionById);
adminRouter.get("/user/:userId/getUserSubscription", getUserSubscriptionById);


export default adminRouter;
