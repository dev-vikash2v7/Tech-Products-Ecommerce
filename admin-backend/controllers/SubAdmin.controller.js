import SubAdmin from "../models/SubAdmin.model.js";
import bcrypt from "bcrypt";

const createSubAdmin = async (req, res) => {
  try {
    const { email, password, permissions } = req.body;

    // Hash the password before storing it in the database
    const hashedPassword = await bcrypt.hash(password, 10);

    const newSubAdmin = new SubAdmin({
      email,
      password: hashedPassword, // Ensure to hash the password before saving to the database
      permissions: {
        userManagement: permissions.includes("manageUsers"),
        productManagement: permissions.includes("manageProducts"),
        transactionManagement: permissions.includes("manageTransactions"),
        refundManagement: permissions.includes("manageRefunds"),
      },
    });

    const savedSubAdmin = await newSubAdmin.save();

    return res.status(201).json(savedSubAdmin);
  } catch (error) {
    return res.status(500).json({ error: "Internal server error" });
  }
};

const updateSubAdminPermissions = async (req, res) => {
  try {
    const { permissions } = req.body;
    const subAdminId = req.params.id;

    // Find the subadmin by ID and update permissions
    const updatedSubAdmin = await SubAdmin.findByIdAndUpdate(
      subAdminId,
      { $set: { permissions } },
      { new: true }
    );

    if (!updatedSubAdmin) {
      return res.status(404).json({ error: "SubAdmin not found" });
    }

    return res.json(updatedSubAdmin);
  } catch (error) {
    return res.status(500).json({ error: "Internal server error" });
  }
};

const deleteSubAdmin = async (req, res) => {
  try {
    const subAdminId = req.params.id;

    // Find and delete the subadmin by ID
    const deletedSubAdmin = await SubAdmin.findByIdAndDelete(subAdminId);

    if (!deletedSubAdmin) {
      return res.status(404).json({ error: "SubAdmin not found" });
    }

    return res.json({ message: "SubAdmin deleted successfully" });
  } catch (error) {
    return res.status(500).json({ error: "Internal server error" });
  }
};

const getAllSubAdmins = async (req, res) => {
  try {
    const subAdmins = await SubAdmin.find(
      {},
      "_id email permissions createdAt updatedAt"
    );

    return res.json(subAdmins);
  } catch (error) {
    return res.status(500).json({ error: "Internal server error" });
  }
};

const getSubAdminById = async (req, res) => {
  try {
    const subAdmin = await SubAdmin.findById(req.params.subAdminId);
    if (!subAdmin) {
      return res.status(404).json({ message: "SubAdmin not found" });
    }
    res.json(subAdmin);
  } catch (error) {
    res.status(500).json({ message: "Internal server error" });
  }
};

export {
  createSubAdmin,
  updateSubAdminPermissions,
  deleteSubAdmin,
  getAllSubAdmins,
  getSubAdminById,
};
