import express from "express";
import {
  createClient,
  getClientsByBelongsTo,
} from "../controllers/MyClients.controller.js";
import { verifyToken } from "../middlewares/Token.js";

const clientsRouter = express.Router();

// Define routes
clientsRouter.post("/create", createClient);
clientsRouter.get("/get", verifyToken, getClientsByBelongsTo);

export default clientsRouter;
