import Admin from "../models/Admin.model.js";
import User from "../models/User.model.js";
import jwt from "jsonwebtoken";
import bcrypt from "bcrypt";
import Product from "../models/Product.model.js";

import { error, success } from "../constants.js";
import Class from "../models/Class.model.js";
import Booking from "../models/Booking.model.js";
import Transaction from "../models/Transaction.model.js";
import mongoose from "mongoose";
import TermsAndConditions from "../models/TermsAndConditions.model.js";
import ContactUs from "../models/ContactUs.model.js";
import PrivacyPolicy from "../models/PrivacyPolicy.model.js";
import FAQ from "../models/FAQ.modal.js";
import SubAdmin from "../models/SubAdmin.model.js";

const registerAdmin = async (req, res) => {
  try {
    const { username, email, password } = req.body;

    // Check if the username already exists in the database
    const existingAdmin = await Admin.findOne({ username });
    if (existingAdmin) {
      return res.status(400).json({ error: "Username already exists" });
    }

    // Hash the password before storing it in the database
    const hashedPassword = await bcrypt.hash(password, 10);

    // Create a new admin document and save it to the database
    const newAdmin = new Admin({ username, email, password: hashedPassword });
    await newAdmin.save();

    // Generate the access token
    const accessToken = jwt.sign(
      { username: newAdmin.username },
      "access_token",
      {
        // expiresIn: '1h', // Access token expiration time (can be adjusted as per your requirement)
      }
    );

    // Generate the refresh token
    const refreshToken = jwt.sign(
      { username: newAdmin.username },
      "your_refresh_secret",
      {
        expiresIn: "7d", // Refresh token expiration time (can be adjusted as per your requirement)
      }
    );

    // Return the access token and the refresh token in the response
    return res.status(201).json({ accessToken, refreshToken });
  } catch (err) {
    console.error("Error in registerAdmin:", err);
    return res.status(500).json({ error: "Internal server error" });
  }
};

const loginAdmin = async (req, res) => {
  try {
    const { email, password } = req.body;

    // Find the admin in the database by the provided username
    const admin = await Admin.findOne({ email: email });
    const subAdmin = await SubAdmin.findOne({ email: email });
    if (!admin) {
      if (!subAdmin) return res.status(404).json({ error: "Admin not found" });
    }

    if (admin) {
      // Compare the provided password with the hashed password in the database
      const isPasswordValid = await bcrypt.compare(password, admin.password);
      if (!isPasswordValid) {
        return res.status(401).json({ error: "Invalid credentials" });
      }

      // Generate the access token
      const accessToken = jwt.sign({ username: admin.email }, "access_token", {
        // expiresIn: '1h', // Access token expiration time (can be adjusted as per your requirement)
      });

      // Generate the refresh token
      const refreshToken = jwt.sign(
        { username: admin.email },
        "your_refresh_secret",
        {
          expiresIn: "7d", // Refresh token expiration time (can be adjusted as per your requirement)
        }
      );

      // Return the access token and the refresh token in the response
      return res.status(200).json({ accessToken, refreshToken, role: "admin" });
    } else if (subAdmin) {
      // Compare the provided password with the hashed password in the database
      const isPasswordValid = await bcrypt.compare(password, subAdmin.password);
      if (!isPasswordValid) {
        return res.status(401).json({ error: "Invalid credentials" });
      }

      // Generate the access token
      const accessToken = jwt.sign(
        { username: subAdmin.email },
        "access_token",
        {
          // expiresIn: '1h', // Access token expiration time (can be adjusted as per your requirement)
        }
      );

      // Generate the refresh token
      const refreshToken = jwt.sign(
        { username: subAdmin.email },
        "your_refresh_secret",
        {
          expiresIn: "7d", // Refresh token expiration time (can be adjusted as per your requirement)
        }
      );

      // Return the access token and the refresh token in the response
      return res.status(200).json({
        accessToken,
        refreshToken,
        permissions: subAdmin.permissions,
        role: "subadmin",
      });
    }
    return res.status(500).json({ error: "Internal server error" });
  } catch (err) {
    console.error("Error in loginAdmin:", err);
    return res.status(500).json({ error: "Internal server error" });
  }
};

// Controller function to update an admin by ID
export const updateAdminById = async (req, res) => {
  try {
    // Extract the updated admin data from the request body
    const updatedAdminData = {
      username: req.body.username,
      password: req.body.password,
      email: req.body.email,
      phone: req.body.phone,
      profileImageUrl: req.body.profileImageUrl,
      company: req.body.company,
      companySite: req.body.companySite,
      country: req.body.country,
    };

    // Find the admin by ID and update the information
    const updatedAdmin = await Admin.findByIdAndUpdate(
      req.params.adminId,
      updatedAdminData,
      { new: true }
    );

    if (!updatedAdmin) {
      return res.status(404).json({ message: "Admin not found" });
    }

    res.status(200).json(updatedAdmin);
  } catch (error) {
    res.status(500).json({ message: "Failed to update admin", error });
  }
};

// Controller function to update the password of an admin by ID
export const updateAdminPasswordById = async (req, res) => {
  try {
    const { currentPassword, newPassword } = req.body;

    // Find the admin by ID
    const admin = await Admin.findById(req.params.adminId);

    if (!admin) {
      return res.status(404).json({ message: "Admin not found" });
    }

    // Verify the current password
    const isPasswordValid = await bcrypt.compare(
      currentPassword,
      admin.password
    );

    if (!isPasswordValid) {
      return res.status(401).json({ message: "Current password is incorrect" });
    }

    // Hash and update the new password
    const hashedNewPassword = await bcrypt.hash(newPassword, 10);
    admin.password = hashedNewPassword;

    // Save the updated admin
    const updatedAdmin = await admin.save();

    res.status(200).json(updatedAdmin);
  } catch (error) {
    res.status(500).json({ message: "Failed to update admin password", error });
  }
};

const getAdminAccount = async (req, res) => {
  try {
    // Fetch all admins from the database
    const admins = await Admin.find({}, "-password"); // Exclude the password field from the result

    // Return the list of admins in the response
    return res.status(200).json(admins[0]);
  } catch (err) {
    console.error("Error in getAllAdmins:", err);
    return res.status(500).json({ error: "Internal server error" });
  }
};

const getAllUsers = async (req, res) => {
  try {
    const page = req.query.page || 1; // Get the page number from the query parameters (default to page 1)
    const limit = req.query.limit || 10; // Get the number of users per page from the query parameters (default to 10)

    // Get the search query from the query parameters
    const searchQuery = req.query.q || ""; // Default to empty string if no query provided

    // Define the filter criteria based on the search query
    const filterCriteria = {
      $or: [
        { firstName: { $regex: searchQuery, $options: "i" } }, // Case-insensitive search by firstName
        { lastName: { $regex: searchQuery, $options: "i" } }, // Case-insensitive search by lastName
      ],
    };

    const { type, location, startDate, endDate } = req.query;

    if (location) {
      filterCriteria.primaryLocation = {
        $regex: new RegExp(location, "i"), // "i" flag for case-insensitive matching
      };
    }

    if (type) {
      filterCriteria.role = {
        $regex: new RegExp(type, "i"), // "i" flag for case-insensitive matching
      };
    }

    // Add date filtering criteria
    if (startDate && endDate) {
      const dateRegex = /^\d{4}-\d{2}-\d{2}$/; // yyyy-MM-dd format
      if (dateRegex.test(startDate) && dateRegex.test(endDate)) {
        // Add date range criteria
        filterCriteria.createdAt = {
          $gte: new Date(startDate + "T00:00:00.000Z"), // Start of the day
          $lt: new Date(endDate + "T23:59:59.999Z"), // End of the day
        };
      } else {
        console.error("Invalid date format. Use yyyy-MM-dd format.");
        return res.status(200).json({
          docs: [],
          totalDocs: 0,
          limit: limit,
          page: page,
          totalPages: 0,
        });
      }
    }

    // Use the paginate method to fetch paginated users
    const result = await User.paginate(filterCriteria, { page, limit });

    // Return the paginated list of users in the response
    return res.status(200).json(result);
  } catch (err) {
    console.error("Error in getAllUsers:", err);
    return res.status(500).json({ error: "Internal server error" });
  }
};

const getAllAdmins = async (req, res) => {
  try {
    // Fetch all admins from the database
    const admins = await Admin.find({}, "-password"); // Exclude the password field from the result

    // Return the list of admins in the response
    return res.status(200).json(admins);
  } catch (err) {
    console.error("Error in getAllAdmins:", err);
    return res.status(500).json({ error: "Internal server error" });
  }
};

const getUserById = async (req, res) => {
  try {
    const { userId } = req.params;

    // Fetch the user details from the database based on the userId
    const user = await User.findById(userId).populate("favourites");

    // Check if the user with the provided userId exists
    if (!user) {
      return res.status(404).json({ error: "User not found" });
    }

    // Return the user details in the response
    return res.status(200).json(user);
  } catch (err) {
    console.error("Error in getUserById:", err);
    return res.status(500).json({ error: "Internal server error" });
  }
};

const blockUser = async (req, res) => {
  try {
    const { userId } = req.params;

    // Find the user by userId in the database
    const user = await User.findById(userId);
    if (!user) {
      return res.status(404).json({ error: "User not found" });
    }

    // Perform any logic to block the user (e.g., update a "blocked" field in the user document)
    user.isBlocked = true;
    await user.save();

    // Return the updated user data as a response
    return res.status(200).json(user);
  } catch (err) {
    console.error("Error blocking user:", err);
    return res.status(500).json({ error: "Internal server error" });
  }
};

const unblockUser = async (req, res) => {
  try {
    const { userId } = req.params;

    // Find the user by userId in the database
    const user = await User.findById(userId);
    if (!user) {
      return res.status(404).json({ error: "User not found" });
    }

    // Perform any logic to block the user (e.g., update a "blocked" field in the user document)
    user.isBlocked = false;
    await user.save();

    // Return the updated user data as a response
    return res.status(200).json(user);
  } catch (err) {
    console.error("Error unblocking user:", err);
    return res.status(500).json({ error: "Internal server error" });
  }
};

const getProductById = async (req, res) => {
  try {
    const { productId } = req.params;

    // Fetch the product details from the database based on the userId
    const product = await Product.findById(productId).populate("userId");

    // Check if the product with the provided productId exists
    if (!product) {
      return res.status(404).json({ error: "Product not found" });
    }

    // Return the product details in the response
    return res.status(200).json(product);
  } catch (err) {
    console.error("Error in getProductById:", err);
    return res.status(500).json({ error: "Internal server error" });
  }
};

const createNewProduct = async (req, res) => {
  try {
    const {
      title,
      category,
      description,
      condition,
      images,
      price,
      currency,
      currencySymbol,
    } = req.body;

    if (!title) {
      return res.status(400).json({
        message: "Title is required",
      });
    }

    if (!category) {
      return res.status(400).json({
        message: "Category is required",
      });
    }

    if (!description) {
      return res.status(400).json({
        message: "Description is required",
      });
    }

    if (!condition) {
      return res.status(400).json({
        message: "Condition is required",
      });
    }

    if (!images) {
      return res.status(400).json({
        message: "Images are required",
      });
    }

    if (!price) {
      return res.status(400).json({
        message: "Price is required",
      });
    }

    let newProduct = new Product({
      title: title,
      category: category,
      description: description,
      condition: condition,
      images: images,
      price: price,
      currency: currency,
      currencySymbol: currencySymbol,
      userId: req.user,
    });

    newProduct = await newProduct.save();

    res.status(201).json({
      newProduct,
      message: success.PRODUCT_CREATED,
    });
  } catch (err) {
    res.status(500).json({
      message: error.INTERNAL_SERVER_ERROR,
    });
  }
};

const getAllProducts = async (req, res) => {
  try {
    const { page, limit, category, condition, minPrice, maxPrice, query } =
      req.query;

    const options = {
      page: parseInt(page, 10) || 1,
      limit: parseInt(limit, 10) || 10,
    };

    const filterCriteria = {};

    if (category) {
      filterCriteria.category = category;
    }

    if (condition) {
      filterCriteria.condition = condition;
    }

    if (minPrice || maxPrice) {
      filterCriteria.price = {};
      if (minPrice) {
        filterCriteria.price.$gte = parseFloat(minPrice);
      }
      if (maxPrice) {
        filterCriteria.price.$lte = parseFloat(maxPrice);
      }
    }

    const searchCriteria = query
      ? {
          $or: [
            { title: { $regex: query, $options: "i" } },
            { "userId.firstName": { $regex: query, $options: "i" } },
            { "userId.lastName": { $regex: query, $options: "i" } },
            { "userId.email": { $regex: query, $options: "i" } },
            { "userId.phone": { $regex: query, $options: "i" } },
          ],
        }
      : {};

    // Modify this part to include the category filter
    const combinedCriteria = {
      ...filterCriteria,
      ...searchCriteria,
    };

    // Only add the category filter if it's not an empty string (All)
    if (category && category !== "") {
      combinedCriteria.category = category;
    }

    const products = await Product.paginate(combinedCriteria, options);

    res.status(200).json(products);
  } catch (err) {
    res.status(500).json({
      message: error.INTERNAL_SERVER_ERROR,
    });
  }
};

const editProduct = async (req, res) => {
  try {
    const { productId } = req.params;
    const {
      title,
      category,
      description,
      condition,
      images,
      price,
      currency,
      currencySymbol,
    } = req.body;

    const updatedProduct = await Product.findByIdAndUpdate(
      productId,
      {
        title,
        category,
        description,
        condition,
        images,
        price,
        currency,
        currencySymbol,
      },
      { new: true }
    );

    if (!updatedProduct) {
      return res.status(404).json({
        message: error.PRODUCT_NOT_FOUND,
      });
    }

    res.status(200).json({
      updatedProduct,
      message: success.PRODUCT_UPDATED,
    });
  } catch (err) {
    res.status(500).json({
      message: error.INTERNAL_SERVER_ERROR,
    });
  }
};

const deleteProduct = async (req, res) => {
  try {
    const { productId } = req.params;

    const deletedProduct = await Product.findByIdAndDelete(productId);

    if (!deletedProduct) {
      return res.status(404).json({
        message: error.PRODUCT_NOT_FOUND,
      });
    }

    res.status(200).json({
      message: success.PRODUCT_DELETED,
    });
  } catch (err) {
    res.status(500).json({
      message: error.INTERNAL_SERVER_ERROR,
    });
  }
};

const filterProducts = async (req, res) => {
  try {
    const { category, condition, minPrice, maxPrice, page, limit } = req.query;

    const options = {
      page: parseInt(page, 10) || 1,
      limit: parseInt(limit, 10) || 10,
    };

    const filterCriteria = {};

    if (category) {
      filterCriteria.category = category;
    }

    if (condition) {
      filterCriteria.condition = condition;
    }

    if (minPrice || maxPrice) {
      filterCriteria.price = {};
      if (minPrice) {
        filterCriteria.price.$gte = minPrice;
      }
      if (maxPrice) {
        filterCriteria.price.$lte = maxPrice;
      }
    }

    const products = await Product.paginate(filterCriteria, options);

    res.status(200).json(products);
  } catch (err) {
    res.status(500).json({
      message: error.INTERNAL_SERVER_ERROR,
    });
  }
};

const searchProducts = async (req, res) => {
  try {
    const { query, page, limit } = req.query;

    const options = {
      page: parseInt(page, 10) || 1,
      limit: parseInt(limit, 10) || 10,
    };

    const searchCriteria = {
      $or: [
        { _id: query }, // Search by product ID
        { title: { $regex: query, $options: "i" } },
        { "userId.firstName": { $regex: query, $options: "i" } },
        { "userId.lastName": { $regex: query, $options: "i" } },
        { "userId.email": { $regex: query, $options: "i" } },
        { "userId.phone": { $regex: query, $options: "i" } },
      ],
    };

    const products = await Product.paginate(searchCriteria, options);

    res.status(200).json(products);
  } catch (err) {
    res.status(500).json({
      message: error.INTERNAL_SERVER_ERROR,
    });
  }
};

// Create a new class
const createNewClass = async (req, res) => {
  try {
    const {
      name,
      imageUrl,
      startTime,
      endTime,
      description,
      instructor,
      createdBy,
    } = req.body;

    // Create a new class document and save it to the database
    const newClass = new Class({
      name,
      imageUrl,
      startTime,
      endTime,
      description,
      instructor,
      createdBy,
    });
    await newClass.save();

    // Return the newly created class in the response
    return res.status(201).json(newClass);
  } catch (err) {
    console.error("Error in createNewClass:", err);
    return res.status(500).json({ error: "Internal server error" });
  }
};

// Get all classes
const getAllClasses = async (req, res) => {
  try {
    const page = req.query.page || 1; // Get the page number from the query parameters (default to page 1)
    const limit = req.query.limit || 10; // Get the number of classes per page from the query parameters (default to 10)

    // Define filter criteria
    const { instructor, startTime, endTime, query, startDate, endDate } =
      req.query;
    const filterCriteria = {};

    if (instructor) {
      filterCriteria.instructor = instructor;
    }

    if (startTime && endTime) {
      filterCriteria.startTime = {
        $gte: new Date(startTime),
        $lte: new Date(endTime),
      };
    }

    const searchCriteria = query
      ? {
          name: { $regex: query, $options: "i" },
        }
      : {};

    // Add date filtering criteria
    if (startDate && endDate) {
      const dateRegex = /^\d{4}-\d{2}-\d{2}$/; // yyyy-MM-dd format
      if (dateRegex.test(startDate) && dateRegex.test(endDate)) {
        // Add date range criteria
        filterCriteria.createdAt = {
          $gte: new Date(startDate + "T00:00:00.000Z"), // Start of the day
          $lt: new Date(endDate + "T23:59:59.999Z"), // End of the day
        };
      } else {
        console.error("Invalid date format. Use yyyy-MM-dd format.");
        return res.status(200).json({
          docs: [],
          totalDocs: 0,
          limit: limit,
          page: page,
          totalPages: 0,
        });
      }
    }

    // Combine filter and search criteria
    const combinedCriteria = {
      ...filterCriteria,
      ...searchCriteria,
    };

    // Use the paginate method to fetch paginated classes
    const classes = await Class.paginate(combinedCriteria, {
      page,
      limit,
    });

    // Manually populate the 'instructor' field
    for (const classItem of classes.docs) {
      const instructorDoc = await User.findById(classItem.instructor);
      classItem.instructor = instructorDoc;
    }

    // Return the paginated list of classes in the response
    return res.status(200).json(classes);
  } catch (err) {
    console.error("Error in getAllClasses:", err);
    return res.status(500).json({ error: "Internal server error" });
  }
};

// Get a class by ID
const getClassById = async (req, res) => {
  try {
    const { classId } = req.params;

    // Fetch the class details from the database based on the classId
    const classDetails = await Class.findById(classId);

    // Check if the class with the provided classId exists
    if (!classDetails) {
      return res.status(404).json({ error: "Class not found" });
    }

    // Return the class details in the response
    return res.status(200).json(classDetails);
  } catch (err) {
    console.error("Error in getClassById:", err);
    return res.status(500).json({ error: "Internal server error" });
  }
};

// Update a class by ID
const editClass = async (req, res) => {
  try {
    const { classId } = req.params;
    const { name, imageUrl, startTime, endTime, description, instructor } =
      req.body;

    const updatedClass = await Class.findByIdAndUpdate(
      classId,
      { name, imageUrl, startTime, endTime, description, instructor },
      { new: true }
    );

    if (!updatedClass) {
      return res.status(404).json({ error: "Class not found" });
    }

    // Return the updated class in the response
    return res.status(200).json(updatedClass);
  } catch (err) {
    console.error("Error in editClass:", err);
    return res.status(500).json({ error: "Internal server error" });
  }
};

// Delete a class by ID
const deleteClass = async (req, res) => {
  try {
    const { classId } = req.params;

    const deletedClass = await Class.findByIdAndDelete(classId);

    if (!deletedClass) {
      return res.status(404).json({ error: "Class not found" });
    }

    // Return a success message in the response
    return res.status(200).json({ message: "Class deleted successfully" });
  } catch (err) {
    console.error("Error in deleteClass:", err);
    return res.status(500).json({ error: "Internal server error" });
  }
};

// Filter classes based on criteria
const filterClasses = async (req, res) => {
  try {
    const { instructor, startTime, endTime } = req.query;

    const filterCriteria = {};

    if (instructor) {
      filterCriteria.instructor = instructor;
    }

    if (startTime && endTime) {
      filterCriteria.startTime = {
        $gte: new Date(startTime),
        $lte: new Date(endTime),
      };
    }

    const classes = await Class.find(filterCriteria);

    res.status(200).json(classes);
  } catch (err) {
    console.error("Error in filterClasses:", err);
    res.status(500).json({ error: "Internal server error" });
  }
};

// Search for classes by name
const searchClasses = async (req, res) => {
  try {
    const { query } = req.query;

    const searchCriteria = {
      name: { $regex: query, $options: "i" },
    };

    const classes = await Class.find(searchCriteria);

    res.status(200).json(classes);
  } catch (err) {
    console.error("Error in searchClasses:", err);
    res.status(500).json({ error: "Internal server error" });
  }
};

const getAllBookings = async (req, res) => {
  try {
    const page = req.query.page || 1; // Get the page number from the query parameters (default to page 1)
    const limit = req.query.limit || 10; // Get the number of bookings per page from the query parameters (default to 10)

    // You can add more filter and search options here based on your requirements
    const { classId, userId, query, startDate, endDate } = req.query;

    // Define filter criteria based on query parameters
    const filterCriteria = {};

    // Define search criteria based on query parameters
    const searchCriteria = {};

    if (classId) {
      filterCriteria.class = classId;
    }

    if (userId) {
      filterCriteria.user = userId;
    }

    // Perform a case-insensitive search for _id if a valid query is provided
    if (query) {
      // Validate that query is in a valid ObjectId format
      const objectIdRegex = /^[0-9a-fA-F]{24}$/;
      if (objectIdRegex.test(query)) {
        searchCriteria._id = query;
      } else {
        // Handle the case where query is not a valid ObjectId
        console.error("Invalid ObjectId format:", query);
        return res.status(200).json({
          docs: [],
          totalDocs: 0,
          limit: limit,
          page: page,
          totalPages: 0,
        });
      }
    }

    // Add date filtering criteria
    if (startDate && endDate) {
      const dateRegex = /^\d{4}-\d{2}-\d{2}$/; // yyyy-MM-dd format
      if (dateRegex.test(startDate) && dateRegex.test(endDate)) {
        // Add date range criteria
        filterCriteria.createdAt = {
          $gte: new Date(startDate + "T00:00:00.000Z"), // Start of the day
          $lt: new Date(endDate + "T23:59:59.999Z"), // End of the day
        };
      } else {
        console.error("Invalid date format. Use yyyy-MM-dd format.");
        return res.status(200).json({
          docs: [],
          totalDocs: 0,
          limit: limit,
          page: page,
          totalPages: 0,
        });
      }
    }

    // Combine filter and search criteria
    const combinedCriteria = {
      ...filterCriteria,
      ...searchCriteria,
    };

    // Use the paginate method to fetch paginated bookings
    const bookings = await Booking.paginate(combinedCriteria, {
      page,
      limit,
      populate: [
        { path: "class", model: "Classes" }, // Populate the 'class' field
        { path: "user", model: "Users" }, // Populate the 'user' field
        { path: "transaction", model: "Transactions" }, // Populate the 'user' field
      ],
    });

    // Return the paginated list of bookings in the response
    return res.status(200).json(bookings);
  } catch (err) {
    console.error("Error in getAllBookings:", err);
    return res.status(500).json({});
  }
};

// Function to get a booking by ID
const getBookingById = async (req, res) => {
  try {
    const { bookingId } = req.params;

    // Fetch the booking details from the database based on the bookingId
    const booking = await Booking.findById(bookingId);

    // Check if the booking with the provided bookingId exists
    if (!booking) {
      return res.status(404).json({ error: "Booking not found" });
    }

    // Return the booking details in the response
    return res.status(200).json(booking);
  } catch (err) {
    console.error("Error in getBookingById:", err);
    return res.status(500).json({ error: "Internal server error" });
  }
};

// Function to create a new booking
const createBooking = async (req, res) => {
  try {
    const { classId, userId, amount } = req.body;

    // Check if the class and user exist (You can add additional validation as needed)

    // Create a new transaction document
    const newTransaction = new Transaction({ amount, user: userId });

    // Create a new booking document and save it to the database
    const newBooking = new Booking({
      class: classId,
      user: userId,
      transaction: newTransaction._id,
    });

    // Save both the transaction and booking to the database
    await newTransaction.save();
    await newBooking.save();

    // Return the newly created booking in the response
    return res.status(201).json(newBooking);
  } catch (err) {
    console.error("Error in createBooking:", err);
    return res.status(500).json({ error: "Internal server error" });
  }
};

// Function to delete a booking by ID
const deleteBooking = async (req, res) => {
  try {
    const { bookingId } = req.params;

    // Find the booking by bookingId in the database
    const booking = await Booking.findById(bookingId);
    if (!booking) {
      return res.status(404).json({ error: "Booking not found" });
    }

    // Delete the booking from the database
    await Booking.findByIdAndDelete(bookingId);

    // Return a success message in the response
    return res.status(200).json({ message: success.BOOKING_DELETED });
  } catch (err) {
    console.error("Error in deleteBooking:", err);
    return res.status(500).json({ error: "Internal server error" });
  }
};

// Function to search bookings by class or user ID
const searchBookings = async (req, res) => {
  try {
    const { query } = req.query;

    // Search for bookings by class or user ID
    const bookings = await Booking.find({
      $or: [
        { class: { $regex: query, $options: "i" } }, // Case-insensitive search
        { user: { $regex: query, $options: "i" } },
      ],
    });

    // Return the list of matched bookings in the response
    return res.status(200).json(bookings);
  } catch (err) {
    console.error("Error in searchBookings:", err);
    return res.status(500).json({ error: "Internal server error" });
  }
};

// Function to filter bookings based on specific criteria
const filterBookings = async (req, res) => {
  try {
    // Define filter criteria based on query parameters
    const filterCriteria = {};

    // You can add more filter options here based on your requirements
    const { classId, userId } = req.query;

    if (classId) {
      filterCriteria.class = classId;
    }

    if (userId) {
      filterCriteria.user = userId;
    }

    // Fetch bookings from the database based on the filter criteria
    const bookings = await Booking.find(filterCriteria);

    // Return the list of filtered bookings in the response
    return res.status(200).json(bookings);
  } catch (err) {
    console.error("Error in filterBookings:", err);
    return res.status(500).json({ error: "Internal server error" });
  }
};

// Function to fetch all transactions
const getAllTransactions = async (req, res) => {
  try {
    const page = req.query.page || 1; // Get the page number from the query parameters (default to page 1)
    const limit = req.query.limit || 10; // Get the number of transactions per page from the query parameters (default to 10)

    // Define filter criteria based on query parameters
    const filterCriteria = {};

    // Define search criteria based on query parameters
    const searchCriteria = {};

    // You can add more filter and search options here based on your requirements
    const { userId, query, startDate, endDate } = req.query;

    if (userId) {
      filterCriteria.user = userId;
    }

    // Perform a case-insensitive search for _id if a valid query is provided
    if (query) {
      // Validate that query is in a valid ObjectId format
      const objectIdRegex = /^[0-9a-fA-F]{24}$/;
      if (objectIdRegex.test(query)) {
        searchCriteria._id = query;
      } else {
        // Handle the case where query is not a valid ObjectId
        console.error("Invalid ObjectId format:", query);
        return res.status(200).json({
          docs: [],
          totalDocs: 0,
          limit: limit,
          page: page,
          totalPages: 0,
        });
      }
    }

    // Add date filtering criteria
    if (startDate && endDate) {
      const dateRegex = /^\d{4}-\d{2}-\d{2}$/; // yyyy-MM-dd format
      if (dateRegex.test(startDate) && dateRegex.test(endDate)) {
        // Add date range criteria
        filterCriteria.createdAt = {
          $gte: new Date(startDate + "T00:00:00.000Z"), // Start of the day
          $lt: new Date(endDate + "T23:59:59.999Z"), // End of the day
        };
      } else {
        console.error("Invalid date format. Use yyyy-MM-dd format.");
        return res.status(200).json({
          docs: [],
          totalDocs: 0,
          limit: limit,
          page: page,
          totalPages: 0,
        });
      }
    }

    // Combine filter and search criteria
    const combinedCriteria = {
      ...filterCriteria,
      ...searchCriteria,
    };

    // Use the paginate method to fetch paginated transactions and populate the 'user' field
    const transactions = await Transaction.paginate(combinedCriteria, {
      page,
      limit,
      populate: {
        path: "user",
        model: "Users", // Reference to the User model
      },
    });

    // Return the list of filtered and searched transactions in the response
    return res.status(200).json(transactions);
  } catch (err) {
    console.error("Error in getAllTransactions:", err);
    return res.status(500).json({ error: "Internal server error" });
  }
};

// GET Terms and Conditions
export const getTermsAndConditions = async (req, res) => {
  try {
    const termsAndConditions = await TermsAndConditions.find();
    res.status(200).json(termsAndConditions);
  } catch (error) {
    res
      .status(500)
      .json({ message: "Could not fetch Terms and Conditions", error });
  }
};

// CREATE or UPDATE Terms and Conditions
export const updateTermsAndConditions = async (req, res) => {
  const { url } = req.body;

  try {
    let termsAndConditions = await TermsAndConditions.findOne();

    if (!termsAndConditions) {
      termsAndConditions = new TermsAndConditions({ url });
      await termsAndConditions.save();
    } else {
      termsAndConditions.url = url;
      await termsAndConditions.save();
    }

    res.status(200).json(termsAndConditions);
  } catch (error) {
    res.status(500).json({
      message: "Could not create or update Terms and Conditions",
      error,
    });
  }
};

// GET Contact Us
export const getContactUs = async (req, res) => {
  try {
    const contactUs = await ContactUs.find();
    res.status(200).json(contactUs);
  } catch (error) {
    res
      .status(500)
      .json({ message: "Could not fetch Contact Us information", error });
  }
};

// CREATE or UPDATE Contact Us
export const updateContactUs = async (req, res) => {
  const { email, phone } = req.body;

  try {
    let contactUs = await ContactUs.findOne();

    if (!contactUs) {
      contactUs = new ContactUs({ email, phone });
      await contactUs.save();
    } else {
      contactUs.email = email;
      contactUs.phone = phone;
      await contactUs.save();
    }

    res.status(200).json(contactUs);
  } catch (error) {
    res.status(500).json({
      message: "Could not create or update Contact Us information",
      error,
    });
  }
};

// GET Privacy Policy
export const getPrivacyPolicy = async (req, res) => {
  try {
    const privacyPolicy = await PrivacyPolicy.find();
    res.status(200).json(privacyPolicy);
  } catch (error) {
    res.status(500).json({ message: "Could not fetch Privacy Policy", error });
  }
};

// CREATE or UPDATE Privacy Policy
export const updatePrivacyPolicy = async (req, res) => {
  const { url } = req.body;

  try {
    let privacyPolicy = await PrivacyPolicy.findOne();

    if (!privacyPolicy) {
      privacyPolicy = new PrivacyPolicy({ url });
      await privacyPolicy.save();
    } else {
      privacyPolicy.url = url;
      await privacyPolicy.save();
    }

    res.status(200).json(privacyPolicy);
  } catch (error) {
    res
      .status(500)
      .json({ message: "Could not create or update Privacy Policy", error });
  }
};

// Create a new FAQ entry
export const createFAQ = async (req, res) => {
  try {
    const { question, answer, priority } = req.body;

    const newFAQ = new FAQ({
      question,
      answer,
      priority,
    });

    const savedFAQ = await newFAQ.save();

    res.status(201).json(savedFAQ);
  } catch (error) {
    res.status(500).json({ message: "Failed to create FAQ", error });
  }
};

// Read all FAQ entries
export const getAllFAQs = async (req, res) => {
  try {
    const faqs = await FAQ.find();
    res.status(200).json(faqs);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch FAQs", error });
  }
};

// Read a specific FAQ entry by ID
export const getFAQById = async (req, res) => {
  try {
    const faq = await FAQ.findById(req.params.id);

    if (!faq) {
      return res.status(404).json({ message: "FAQ not found" });
    }

    res.status(200).json(faq);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch FAQ", error });
  }
};

// Update a specific FAQ entry by ID
export const updateFAQById = async (req, res) => {
  try {
    const { question, answer, priority } = req.body;

    const updatedFAQ = await FAQ.findByIdAndUpdate(
      req.params.id,
      { question, answer, priority },
      { new: true }
    );

    if (!updatedFAQ) {
      return res.status(404).json({ message: "FAQ not found" });
    }

    res.status(200).json(updatedFAQ);
  } catch (error) {
    res.status(500).json({ message: "Failed to update FAQ", error });
  }
};

// Delete a specific FAQ entry by ID
export const deleteFAQById = async (req, res) => {
  try {
    const deletedFAQ = await FAQ.findByIdAndRemove(req.params.id);

    if (!deletedFAQ) {
      return res.status(404).json({ message: "FAQ not found" });
    }

    res.status(200).json({ message: "FAQ deleted" });
  } catch (error) {
    res.status(500).json({ message: "Failed to delete FAQ", error });
  }
};

// Create a new Sub Admin
export const createSubAdmin = async (req, res) => {
  try {
    const { name, email, type, country, access, phone, password } = req.body;

    // Hash the password before saving it to the database
    const hashedPassword = await bcrypt.hash(password, 10);

    const newSubAdmin = new SubAdmin({
      name,
      email,
      type,
      country,
      access,
      phone,
      password: hashedPassword,
    });

    const savedSubAdmin = await newSubAdmin.save();

    res.status(201).json(savedSubAdmin);
  } catch (error) {
    res.status(500).json({ message: "Failed to create Sub Admin", error });
  }
};

// Read all Sub Admins with pagination
export const getAllSubAdmins = async (req, res) => {
  try {
    const { page = 1, limit = 10 } = req.query; // Define default values for page and limit

    const options = {
      page: parseInt(page), // Convert page to a number
      limit: parseInt(limit), // Convert limit to a number
    };

    const result = await SubAdmin.paginate({}, options);

    res.status(200).json(result);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch Sub Admins", error });
  }
};

// Update a Sub Admin by ID
export const updateSubAdminById = async (req, res) => {
  try {
    const { name, email, type, country, access, phone, password } = req.body;

    // Hash the password before updating it
    const hashedPassword = await bcrypt.hash(password, 10);

    const updatedSubAdmin = await SubAdmin.findByIdAndUpdate(
      req.params.subAdminId,
      {
        name,
        email,
        type,
        country,
        access,
        phone,
        password: hashedPassword,
      },
      { new: true }
    );

    if (!updatedSubAdmin) {
      return res.status(404).json({ message: "Sub Admin not found" });
    }

    res.status(200).json(updatedSubAdmin);
  } catch (error) {
    res.status(500).json({ message: "Failed to update Sub Admin", error });
  }
};

// Delete a Sub Admin by ID
export const deleteSubAdminById = async (req, res) => {
  try {
    const deletedSubAdmin = await SubAdmin.findByIdAndRemove(
      req.params.subAdminId
    );

    if (!deletedSubAdmin) {
      return res.status(404).json({ message: "Sub Admin not found" });
    }

    res.status(200).json({ message: "Sub Admin deleted" });
  } catch (error) {
    res.status(500).json({ message: "Failed to delete Sub Admin", error });
  }
};

export {
  registerAdmin,
  loginAdmin,
  getAdminAccount,
  getAllUsers,
  getAllAdmins,
  getUserById,
  blockUser,
  unblockUser,

  // Product
  createNewProduct,
  getAllProducts,
  deleteProduct,
  editProduct,
  filterProducts,
  searchProducts,
  getProductById,

  // Class
  createNewClass,
  getAllClasses,
  getClassById,
  editClass,
  deleteClass,
  filterClasses,
  searchClasses,

  // Export the new booking functions
  getAllBookings,
  getBookingById,
  createBooking,
  deleteBooking,
  searchBookings,
  filterBookings,
  getAllTransactions,
};
