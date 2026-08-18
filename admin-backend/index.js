import express from "express";
import mongoose from "mongoose";
import bodyParser from "body-parser";
import cors from "cors";
import rateLimit from "express-rate-limit";
import dotenv from "dotenv";

import stripeInstance from "stripe";

// for socket
import { createServer } from "http";
import { Server } from "socket.io";

import userRouter from "./routes/User.routes.js";
import adminRouter from "./routes/Admin.routes.js";
import transactionRouter from "./routes/Transaction.routes.js";
import stripeRouter from "./routes/Stripe.routes.js";
import subAdminRouter from "./routes/SubAdmin.routes.js";
import twilioRoutes from "./routes/Twilio.routes.js";
import classRouter from "./routes/Class.routes.js";
import BusinessInstructorRouter from "./routes/BusinessInstructor.routes.js";
import clientsRouter from "./routes/MyClients.routes.js";
import categoryRouter from "./routes/Category.routes.js";

import chatRouter from "./routes/Chat.routes.js";
import messageRouter from "./routes/Message.routes.js";
import reviewRouter from "./routes/Review.routes.js";


dotenv.config();

const app = express();
const httpServer = createServer(app);
const io = new Server(httpServer, {});

const stripe = stripeInstance(
  "sk_test_51NUyR0FsxAjpkkqqfZqp0qxOak5z9YiPoYkHBpU0gpukOaV5sGIaQVVwdrXUXkSHRXglb5dp0M2z4CErVJTuYExf008KKJ83Zy"
);

app.use(cors());

app.use(bodyParser.urlencoded({ extended: true }));

app.use(bodyParser.json());

const port = process.env.PORT || 8080;

const rateLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 1000, // maximum number of requests allowed within the window
  message: "Too many requests, please try again later.",
});

// socket
io.on("connection", (socket) => {
  console.log("a user connected");

  socket.on("join chat", (room) => {
    console.log("user joined ", room);
    socket.join(room);
  });

  socket.on("new msgs", (room) => {
    socket.join(room);
  });

  socket.on("room send", async (arg) => {
    io.to(arg.room).emit("room recieve", arg);
  });

  socket.on("msg send", async (arg) => {
    console.log("argument msg recieved", arg);
    io.to(arg.room).emit("msg recieve", arg);
  });

  socket.on("typing", (arg) => {
    console.log("is typeing");
    socket.in(arg.room).emit("typing", arg);
  });
  socket.on("stop typing", (arg) => {
    console.log("is stop typeing");
    socket.in(arg.room).emit("stop typing", arg);
  });

  // socket.on("chat message", (msg) => {
  //   io.emit("chat message", msg);
  // });
  // socket.on("hello from client", (...args) => {
  //   console.log("vals from clns");
  // });
});

mongoose
  .connect(process.env.MONGO_DB_URL, {
    useNewUrlParser: true,
  })
  .then(() => {
    console.log("Successfully connected to MongoDB");
    httpServer.listen(port, "0.0.0.0", () => {
      console.log(`Now listening on port ${port}`);
    });
  })
  .catch((error) => {
    console.log("MongoDB connection failed", error);
  });

app.get("/", (req, res) => {
  res.send(`🚀 Hello World! 🚀 `);
});

app.use("/", userRouter);
app.use("/twilio", twilioRoutes);
app.use("/admin", adminRouter);
app.use("/transactions", transactionRouter);
app.use("/sub-admins", subAdminRouter);
app.use("/classes", classRouter);
app.use("/bsInstructor", BusinessInstructorRouter);
app.use("/myClients", clientsRouter);
app.use("/categories", categoryRouter);
app.use("/chat", chatRouter);
app.use("/message", rateLimiter, messageRouter);
app.use("/stripe", stripeRouter);
app.use("/review", reviewRouter);

app.post("/create-payment-intent", async (req, res) => {
  try {
    const { amount, currency } = req.body;

    // Create a PaymentIntent using the Stripe API
    const paymentIntent = await stripe.paymentIntents.create({
      amount,
      currency,
      payment_method_types: ["card"],
    });

    res.json({
      clientSecret: paymentIntent.client_secret,
      paymentIntent: paymentIntent,
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({ error: error.message });
  }
});
