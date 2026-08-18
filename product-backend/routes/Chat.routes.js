import express from "express";
import {
  accessChat,
  fetchChats,
  accessChatUnread,
  createGroupChat,
  removeFromGroup,
  addToGroup,
  renameGroup,
} from "../controllers/Chat.controller.js";

import { verifyToken, refreshToken } from "../middlewares/Token.js";

const chatRoutes = express.Router();

chatRoutes
  .route("/access_chats/:userId/:productId")
  .get(verifyToken, accessChat);

chatRoutes.route("/access_chats_unread").get(verifyToken, accessChatUnread);

chatRoutes.route("/fetch_chats/").get(verifyToken, fetchChats);

// ? For future use
// chatRoutes.route("/group").post(verifyToken, createGroupChat);
// chatRoutes.route("/rename").put(verifyToken, renameGroup);
// chatRoutes.route("/groupremove").put(verifyToken, removeFromGroup);
// chatRoutes.route("/groupadd").put(verifyToken, addToGroup);

export default chatRoutes;
