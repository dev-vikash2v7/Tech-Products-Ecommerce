import express from "express";

import { verifyToken, refreshToken } from "../middlewares/Token.js";
import {
  fetchUserProfile,
  getAllClassTimeRanges,
  getThisMonthsClasses,
  getThisWeeksClasses,
  getTodaysClasses,
  getUpcomingClasses,
  getUsersWithRoleAndCategory,
  getUsersWithRoleAndCategory2,
  removeBooking,
  signin,
  signinWithoutPassword,
  signup,
  updateUser,
  getMapPointers,
  getClassesForMonth,
} from "../controllers/Users.controller.js";

const userRouter = express.Router();

userRouter.post("/token/refresh", refreshToken);

userRouter.post("/signup", signup);
userRouter.post("/login", signinWithoutPassword);
userRouter.put("/update-profile", verifyToken, updateUser);
userRouter.put("/cancel-booking", verifyToken, removeBooking);
userRouter.get("/user-profile", verifyToken, fetchUserProfile);

userRouter.get("/classes/today", verifyToken, getTodaysClasses);
userRouter.get("/classes/this-week", verifyToken, getThisWeeksClasses);
userRouter.get("/classes/this-month",  getThisMonthsClasses);
userRouter.get("/classes/:year/:month", getClassesForMonth);
userRouter.get("/classes/upcoming", verifyToken, getUpcomingClasses);

userRouter.post("/classes/today", verifyToken, getTodaysClasses);
userRouter.post("/classes/this-week", verifyToken, getThisWeeksClasses);
userRouter.post("/classes/this-month", verifyToken, getThisMonthsClasses);

userRouter.post("/users/instructors", verifyToken, getUsersWithRoleAndCategory);
userRouter.post("/users/instructors-by-category",verifyToken,  getUsersWithRoleAndCategory2);

userRouter.get("/api/users/coordinates", getMapPointers);

userRouter.get(
  "/users/get-classes-time-ranges",
  verifyToken,
  getAllClassTimeRanges
);
export default userRouter;
