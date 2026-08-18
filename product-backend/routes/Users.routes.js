import express from "express";

import {
  updateUserProfile,
  getUserFavorites,
  updateUser,
  toggleFavorite,
  recentlyViewed,
  getRecentlyViewed,
  addNote,
  deleteNote,
  editNote
} from "../controllers/Users.controller.js";

import { verifyToken, refreshToken } from "../middlewares/Token.js";

const userRouter = express.Router();

// Routes

userRouter.post("/token/refresh", refreshToken);

userRouter.post("/update-user-profile", verifyToken, updateUserProfile);
userRouter.post("/update-user", verifyToken, updateUser);

userRouter.get("/favorites", verifyToken, getUserFavorites);
userRouter.post("/favorites/toggle", verifyToken, toggleFavorite);
userRouter.post("/view/recent", verifyToken, recentlyViewed);
userRouter.get("/recent", verifyToken, getRecentlyViewed);

userRouter.post("/user/addNote", addNote);
userRouter.post("/user/editNote", editNote);
userRouter.post("/user/deleteNote", deleteNote);

userRouter.post("/favorites/toggle", verifyToken, toggleFavorite);
userRouter.post("/view/recent", verifyToken, recentlyViewed);
userRouter.get("/recent", verifyToken, getRecentlyViewed);

export default userRouter;
