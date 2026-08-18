import Product from "../models/Product.model.js";

import { error, success } from "../constants.js";
import TransactionModel from "../models/Transaction.model.js";
import IssueModel from "../models/Issue.model.js";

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

const getProductsByCategory = async (req, res) => {
  try {
    const { category } = req.params;
    console.log("category", req.user);

    const { search, tag, minPrice, maxPrice } = req.query;

    // Construct the query for the product search excluding req?.user?._id
    const query = {
      category: category,
      productBought: false,
    };

    // Check if req.user exists and has a valid _id
    if (req.user) {
      // Exclude req.user from the query
      query.userId = { $ne: req.user };
    }

    if (search) {
      query.title = { $regex: new RegExp(search, "i") }; // Case-insensitive search
    }

    let sortOption = {};
    if (tag) {
      if (tag === "1") {
        sortOption = { price: -1 }; // High to Low
      } else if (tag === "2") {
        sortOption = { price: 1 }; // Low to High
      } else if (tag === "3") {
        sortOption = { rating: -1 }; // Rating (assuming you have a 'rating' property)
      } else if (tag === "4") {
        sortOption = { createdAt: -1 }; // Upload Date (assuming you want to sort by creation date)
      }
    }

    // Convert minPrice and maxPrice to numbers
    const minPriceNum = parseInt(minPrice, 10) || 0; // Use 0 if minPrice is not provided or not a valid number
    const maxPriceNum = parseInt(maxPrice, 10) || Number.POSITIVE_INFINITY; // Use infinity if maxPrice is not provided or not a valid number

    // Add price range filter
    query.price = { $gte: minPriceNum, $lte: maxPriceNum };

    const products = await Product.find(query, null, { sort: sortOption });

    // Convert price to numbers before sorting
    products.forEach((product) => {
      product.price = parseInt(product.price);
    });

    // Sort the products
    if (sortOption.price) {
      products.sort((a, b) => {
        return sortOption.price === -1 ? b.price - a.price : a.price - b.price;
      });
    } else if (sortOption.rating) {
      // Implement rating-based sorting here
      // Assuming you have a 'rating' property on the product schema
      // products.sort((a, b) => {
      //   return sortOption.rating === -1 ? b.rating - a.rating : a.rating - b.rating;
      // });
    } else if (sortOption.createdAt) {
      products.sort((a, b) => {
        return b.createdAt - a.createdAt;
      });
    }

    // console.log(products);

    res.status(200).json({ docs: products });
  } catch (err) {
    res.status(500).json({
      message: error.INTERNAL_SERVER_ERROR,
    });
  }
};






const getAllProducts = async (req, res) => {

  try {
    const { search, tag, minPrice, maxPrice } = req.query;

    // console.log("Received query:", req.query);

    // Construct the query for the product search excluding req?.user?._id
    const query = {};

    // Check if req.user exists and has a valid _id
    if (req.user) {
      // Exclude req.user from the query
      query.userId = { $ne: req.user };
    }

    // Add search functionality
    if (search) {
      query.title = { $regex: new RegExp(search, "i") }; // Case-insensitive search
    }

    // Add sorting functionality based on the selected tag
    let sortOption = {};
    if (tag) {
      if (tag === "1") {
        sortOption = { price: -1 }; // High to Low
      } else if (tag === "2") {
        sortOption = { price: 1 }; // Low to High
      } else if (tag === "3") {
        sortOption = { rating: -1 }; // Rating (assuming you have a 'rating' property)
      } else if (tag === "4") {
        sortOption = { createdAt: -1 }; // Upload Date (assuming you want to sort by creation date)
      }
    }

    // Convert minPrice and maxPrice to numbers
    const minPriceNum = parseInt(minPrice, 10) || 0; // Use 0 if minPrice is not provided or not a valid number
    const maxPriceNum = parseInt(maxPrice, 10) || Number.POSITIVE_INFINITY; // Use infinity if maxPrice is not provided or not a valid number

    // Add price range filter
    query.price = { $gte: minPriceNum, $lte: maxPriceNum };

    const products = await Product.find(query, null, { sort: sortOption }) ;
   
    // Convert price to numbers before sorting
    products.forEach((product) => {
      product.price = parseInt(product.price);
    });


    // Sort the products
    if (sortOption.price) {
      products.sort((a, b) => {
        return sortOption.price === -1 ? b.price - a.price : a.price - b.price;
      });
    } else if (sortOption.rating) {
      // Implement rating-based sorting here
      // Assuming you have a 'rating' property on the product schema
      // products.sort((a, b) => {
      //   return sortOption.rating === -1 ? b.rating - a.rating : a.rating - b.rating;
      // });
    } else if (sortOption.createdAt) {
      products.sort((a, b) => {
        return b.createdAt - a.createdAt;
      });
    }

    // console.log(products);

    res.status(200).json({ docs: products });
  } catch (err) {
    res.status(500).json({
      message: error.INTERNAL_SERVER_ERROR,
    });
  }
};

const getMyProducts = async (req, res) => {
  try {
    const { page, limit } = req.query;

    const options = {
      skip: (parseInt(page, 10) - 1) * parseInt(limit, 10) || 0,
      limit: parseInt(limit, 10) || 100,
    };

    const userId = req?.user;
    console.log("userId", userId);
    // Check if req.user exists and has a valid _id
    const query = userId
      ? { userId: userId, productBought: false }
      : { productBought: false };

    const products = await Product.find(query, null, options);

    res.status(200).json({ docs: products });
  } catch (err) {
    res.status(500).json({
      message: error.INTERNAL_SERVER_ERROR,
    });
  }
};


const getUserProducts = async (req, res) => {
  try {
    const { userId } = req.params;

    // Check if req.user exists and has a valid _id
    const query = userId
      ? { userId: userId, productBought: false }
      : { productBought: false };

    const products = await Product.find(query, null);

    res.status(200).json( products );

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

const updateProduct = async (req, res) => {
  try {
    const { productId } = req.params;
    console.log("req.body", req.body, productId);
    const updatedProduct = await Product.findByIdAndUpdate(
      productId,
      req.body,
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

const updateProductBought = async (req, res) => {
  try {
    const { productId } = req.params;
    const { amount, currency, productBought } = req.body;
    const buyerId = req.user; // Assuming you have a user authentication system

    const newTransaction = new TransactionModel({
      productId,
      buyerId,
      amount,
      currency,
    });

    const savedTransaction = await newTransaction.save();

    console.log("req.body", req.body, productId);
    const updatedProduct = await Product.findByIdAndUpdate(
      productId,
      { productBought: productBought, transactionId: savedTransaction?._id },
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


const writeIssue = async (req, res) => {
  console.log("checking the options")
  try {
    const { content  ,productID } = req.body;
    console.log(req.body)
    if (!content ) {
      return res.status(400).json({
        message: "Content Field Required",
      });
    }
    // if (!userID ) {
    //   return res.status(400).json({
    //     message: "UserID Field Required",
    //   });
    // }
    if (!productID ) {
      return res.status(400).json({
        message: "ProductID Field Required",
      });
    }
    const userID = req.user
    let issue = new IssueModel({
      content ,
       userID,
       productID
    });


  let  newIssue = await issue.save();

    res.status(201).json({
      newIssue,
      message: 'Issue Created Successfully',
    });
  } 
  catch (err) {
    console.log(req)
    console.log(err)

    res.status(500).json({
      message: error.INTERNAL_SERVER_ERROR ,
    });
  }
};

export {
  createNewProduct,
  getMyProducts,
  getProductsByCategory,
  getAllProducts,
  deleteProduct,
  editProduct,
  updateProduct,
  updateProductBought,
  getUserProducts,
  writeIssue
};
