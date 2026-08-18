import express from "express";

import {
  loginAdmin,
  registerAdmin,
  getAdminAccount,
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
  // Import class-related functions from the Admin controller
  getAllClasses,
  createNewClass,
  deleteClass,
  editClass,
  searchClasses,
  filterClasses,
  getClassById,
  // Import booking-related functions from the Admin controller
  getAllBookings,
  getBookingById,
  createBooking,
  deleteBooking,
  searchBookings,
  filterBookings,
  getAllTransactions,
  getTermsAndConditions,
  getContactUs,
  getPrivacyPolicy,
  updateTermsAndConditions,
  updateContactUs,
  updatePrivacyPolicy,
  createFAQ,
  getAllFAQs,
  getFAQById,
  updateFAQById,
  deleteFAQById,
  updateAdminById,
  updateAdminPasswordById,
  createSubAdmin,
  getAllSubAdmins,
  updateSubAdminById,
  deleteSubAdminById,
} from "../controllers/Admin.controller..js";

import { verifyToken, refreshToken } from "../middlewares/Token.js";

const adminRouter = express.Router();

// Routes

// adminRouter.post("/token/refresh", refreshToken);

adminRouter.post("/register", registerAdmin);
adminRouter.put("/:adminId", updateAdminById);
adminRouter.put("/:adminId/update-password", updateAdminPasswordById);
adminRouter.post("/login", loginAdmin);
adminRouter.get("/my-account", getAdminAccount);

// Create a new Sub Admin
adminRouter.post("/sub-admin", createSubAdmin);

// Read all Sub Admins
adminRouter.get("/sub-admin", getAllSubAdmins);

// Update a Sub Admin by ID
adminRouter.put("/sub-admin/:subAdminId", updateSubAdminById);

// Delete a Sub Admin by ID
adminRouter.delete("/sub-admin/:subAdminId", deleteSubAdminById);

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

// Classes Routes
adminRouter.get("/classes", getAllClasses);
adminRouter.get("/classes/:classId", getClassById);
adminRouter.post("/classes", createNewClass);
adminRouter.put("/classes/:classId", editClass);
adminRouter.delete("/classes/:classId", deleteClass);
adminRouter.get("/classes/search", searchClasses);
adminRouter.get("/classes/filter", filterClasses);

// Booking Routes
adminRouter.get("/bookings", getAllBookings);
adminRouter.get("/bookings/:bookingId", getBookingById);
adminRouter.post("/bookings", createBooking);
adminRouter.delete("/bookings/:bookingId", deleteBooking);
adminRouter.get("/bookings/search", searchBookings);
adminRouter.get("/bookings/filter", filterBookings);

// Transaction Routes
adminRouter.get("/transactions", getAllTransactions);

// Terms and Conditions Endpoints
adminRouter.get("/terms-and-conditions", getTermsAndConditions);
adminRouter.post("/terms-and-conditions", updateTermsAndConditions);

// Contact Us Endpoints
adminRouter.get("/contact-us", getContactUs);
adminRouter.post("/contact-us", updateContactUs);

// Privacy Policy Endpoints
adminRouter.get("/privacy-policy", getPrivacyPolicy);
adminRouter.post("/privacy-policy", updatePrivacyPolicy);

// Create a new FAQ entry
adminRouter.post("/faq", createFAQ);

// Read all FAQ entries
adminRouter.get("/faq", getAllFAQs);

// Read a specific FAQ entry by ID
adminRouter.get("/faq/:id", getFAQById);

// Update a specific FAQ entry by ID
adminRouter.put("/faq/:id", updateFAQById);

// Delete a specific FAQ entry by ID
adminRouter.delete("/faq/:id", deleteFAQById);

export default adminRouter;
