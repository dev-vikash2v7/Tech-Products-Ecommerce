import express from "express";
import mongoose from "mongoose";
import bodyParser from "body-parser";
import cors from "cors";
import dotenv from "dotenv";

import userRouter from "./routes/Users.routes.js";
import productRouter from "./routes/Products.routes.js";
import stripeRouter from "./routes/Stripe.routes.js";
import chatRouter from "./routes/Chat.routes.js";
import rateLimit from "express-rate-limit";

import nodemailer from 'nodemailer'

// for socket
import { createServer } from "http";
import { Server } from "socket.io";

import messageRouter from "./routes/Message.routes.js";
import boostListingRoutes from "./routes/boostListing.routes.js";

import twilloRouter from "./routes/Twilio.routes.js";
import verificationRouter from "./routes/Verification.routes.js";
import adminRouter from "./routes/Admin.routes.js";
import subscriptionRouter from "./routes/Subsription.routes.js";

import categoryRouter from "./routes/Category.routes.js";
import conditionRouter from "./routes/Condition.routes.js";
import transactionRouter from "./routes/Transaction.routes.js";
import productReviewRouter from "./routes/ProductReview.routes.js";

import refundRouter from "./routes/Refund.routes.js";
import tncRouter from "./routes/TermsAndConditions.routes.js";
import privacyPolicyRouter from "./routes/PrivacyPolicy.routes.js";
import subAdminRouter from "./routes/SubAdmin.routes.js";
import reportsRouter from "./routes/Reports.routes.js";
import dashboardRouter from "./routes/Dashboard.routes.js";
import contactUsRouter from "./routes/ContactUs.routes.js";
import reportUserrouter from "./controllers/ReportUsers.controller.js";
import { writeIssue } from "./controllers/Products.controller.js";
import { verifyToken } from "./middlewares/Token.js";
import { fetchFormula, updateFormula } from "./controllers/CommissionAlgorithm.controller.js";

dotenv.config();

const app = express();
const httpServer = createServer(app);
const io = new Server(httpServer, {});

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

    app.get("/", (req, res) => {
      res.send(`🚀 Hello World 🚀 `);
    });
  })
  .catch((error) => {
    console.log("MongoDB connection failed", error);
  });

app.use("/", rateLimiter, userRouter);
app.use("/twilio", rateLimiter, twilloRouter);
app.use("/veriff", rateLimiter, verificationRouter);

app.use("/chat", chatRouter);
app.use("/product", productRouter);
app.use("/product-review", productReviewRouter);
app.use("/", reportUserrouter);

app.use("/stripe", stripeRouter);
app.use("/message", rateLimiter, messageRouter);
app.use("/boost-listings", boostListingRoutes);
app.use("/admin", adminRouter);
app.use("/categories", categoryRouter);
app.use("/conditions", conditionRouter);
app.use("/transactions", transactionRouter);
app.use("/refunds", refundRouter);
app.use("/terms-and-conditions", tncRouter);
app.use("/privacy-policy", privacyPolicyRouter);
app.use("/contact-us", contactUsRouter);
app.use("/sub-admins", subAdminRouter);
app.use("/reports", reportsRouter);
app.use("/dashboard", dashboardRouter);

app.post("/issue",verifyToken, writeIssue);

app.post("/writeIssue", writeIssue);

app.use("/subscription", subscriptionRouter)


app.put('/updateFormula',updateFormula );
app.get('/fetchFormula', fetchFormula);



app.post("/send-mail",  async(req,res)=>{

  try {
    console.log('sending mail ' , req.body)
    
  const { from , to , subject , message } = req.body;

  let transporter = nodemailer.createTransport({
    service: 'Gmail',
    auth: {
      user: 'vikashvermacom92@gmail.com',
      pass: 'obal jvgo womf sabd' 
    }
  });

  // Email message options
  let mailOptionsForUser = {
    from, // Sender address
    to, // List of recipients
    subject, // Subject line
    text: message // Email body
  };

    await transporter.sendMail(mailOptionsForUser);

    console.log('Email sent successfully');
    res.status(200).send('Email sent successfully');

  } catch (error) {
    console.error('Error sending email:', error);
    res.status(400).send('Failed to send email');
  }


});
