import express from "express";
import {
  allMessages,
  sendMessage,
  updateMessage,
  sendOffer,
  markMessagesAsRead,
} from "../controllers/Message.controller.js";

import { verifyToken } from "../middlewares/Token.js";

const messageRoutes = express.Router();

messageRoutes.route("/fetch_messages/:chatId").get(verifyToken, allMessages);

messageRoutes.route("/send_offer").post(verifyToken, sendOffer);
messageRoutes.route("/send_message").post(verifyToken, sendMessage);
messageRoutes
  .route("/markAsRead/:chatId")
  .get(verifyToken, markMessagesAsRead);
messageRoutes
  .route("/update_message/:messageId")
  .post(verifyToken, updateMessage);

export default messageRoutes;
