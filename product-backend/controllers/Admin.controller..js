import Admin from "../models/Admin.model.js";
import User from "../models/User.model.js";
import jwt from "jsonwebtoken";
import bcrypt from "bcrypt";
import Product from "../models/Product.model.js";

import { error, success } from "../constants.js";
import SubAdminModel from "../models/SubAdmin.model.js";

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
    const { username, password } = req.body;

    // Find the admin in the database by the provided username
    const admin = await Admin.findOne({ username });
    const subAdmin = await SubAdminModel.findOne({ email: username });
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
      const accessToken = jwt.sign(
        { username: admin.username },
        "access_token",
        {
          // expiresIn: '1h', // Access token expiration time (can be adjusted as per your requirement)
        }
      );

      // Generate the refresh token
      const refreshToken = jwt.sign(
        { username: admin.username },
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

const getAllUsers = async (req, res) => {
  try {
    // Fetch all users from the database
    const users = await User.find(); // Exclude the password field from the result

    // Return the list of users in the response
    return res.status(200).json(users);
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
    // const user = await User.findById(userId).populate("favourites");
    const user = await User.findById(userId).populate('subscriptionID');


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


const getUserSubscriptionById = async (req, res) => {
  try {
    const { userId } = req.params;

    // Fetch the user details from the database based on the userId
    // const user = await User.findById(userId).populate("favourites");
    const user = await User.findById(userId).populate('subscriptionID');

    // console.log('getUserSubscriptionById' , user)

    // Check if the user with the provided userId exists
    if (!user) {
      return res.status(404).json({ error: "No user  found" });
    }

    if(!user.subscriptionID)
      return res.status(200).json({isValid  : false });


    // Return the user details in the response
    return res.status(200).json( {isValid  : true , currentSubscriptionId : user.subscriptionID });
  } catch (err) {
    console.error("Error in getUserSubscriptionById:", err);
    return res.status(500).json({ error: "Internal server error" });
  }
};


const updateUserSubscriptionById = async (req, res) => {
  try {
    const { userId  } = req.params;
    const { subscriptionId  } = req.body;

    // Fetch the user details from the database based on the userId
    // const user = await User.findById(userId).populate("favourites");
    const user = await User.findById(userId)
    user.subscriptionID = subscriptionId

   await user.save()
    
    // console.log('updatUserSubscriptionById : ' , user)

    // Check if the user with the provided userId exists
    if (!user) {
      return res.status(404).json({ error: "User not found" });
    }

    // Return the user details in the response
    return res.status(200).json(user.subscriptionID);

  } catch (err) {
    console.error("Error in updatUserSubscriptionById:", err);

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
      const products = await Product.find(combinedCriteria ).populate('userId')

      // console.log( '----------------------\nproducts\n : ' , products ) 

      res.status(200).json({docs : products});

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

export {
  registerAdmin,
  loginAdmin,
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
  getUserSubscriptionById ,
  updateUserSubscriptionById 
};
