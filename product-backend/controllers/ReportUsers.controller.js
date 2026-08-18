import express from "express";
import mongoose from "mongoose";
import ReportUsersModel from "../models/ReportUsers.model.js";

const reportUserrouter = express.Router();

// Middleware to parse JSON requests
reportUserrouter.use(express.json());

// Create a new report user entry
reportUserrouter.post("/reportusers", async (req, res) => {
  try {
    console.log("testinsg", req.body);
    // check if item already exists
    const existingReportUser = await ReportUsersModel.findOne({
      userReported: req.body.userReported,
      reportedBy: req.body.reportedBy,
    });
    if (existingReportUser) {
      return res.status(200).json({
        success: false,
        error: "Report user entry already exists.",
      });
    }
    const reportUser = new ReportUsersModel(req.body);
    const savedReportUser = await reportUser.save();
    res.status(201).json({ success: true, data: savedReportUser });
  } catch (error) {
    res
      .status(500)
      .json({ success: false, error: "Unable to create report user entry." });
  }
});

// Get all report user entries
reportUserrouter.get("/reportusers", async (req, res) => {
  try {
    const reportUsers = await ReportUsersModel.find();
    res.json(reportUsers);
  } catch (error) {
    res.status(500).json({ error: "Unable to fetch report user entries." });
  }
});

// Get a single report user entry by ID
reportUserrouter.get("/reportusers/:id", async (req, res) => {
  try {
    const reportUser = await ReportUsersModel.findById(req.params.id);
    if (!reportUser) {
      return res.status(404).json({ error: "Report user entry not found." });
    }
    res.json(reportUser);
  } catch (error) {
    res.status(500).json({ error: "Unable to fetch report user entry." });
  }
});

// Update a report user entry by ID
reportUserrouter.put("/reportusers/:id", async (req, res) => {
  try {
    const updatedReportUser = await ReportUsersModel.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    if (!updatedReportUser) {
      return res.status(404).json({ error: "Report user entry not found." });
    }
    res.json(updatedReportUser);
  } catch (error) {
    res.status(500).json({ error: "Unable to update report user entry." });
  }
});

// Delete a report user entry by ID
reportUserrouter.delete("/reportusers/:id", async (req, res) => {
  try {
    const deletedReportUser = await ReportUsersModel.findByIdAndRemove(
      req.params.id
    );
    if (!deletedReportUser) {
      return res.status(404).json({ error: "Report user entry not found." });
    }
    res.json(deletedReportUser);
  } catch (error) {
    res.status(500).json({ error: "Unable to delete report user entry." });
  }
});

export default reportUserrouter;
