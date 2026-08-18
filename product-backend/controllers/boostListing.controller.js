// boostListingController.js

import BoostListingModel from "../models/BoostListing.model.js";
import ProductModel from "../models/Product.model.js";

// Create a new boost listing
export const createBoostListing = async (req, res) => {
  try {
    const boostListing = new BoostListingModel(req.body);
    const savedBoostListing = await boostListing.save();
    // update
    const updatedProduct = await ProductModel.findByIdAndUpdate(
      req.body?.product,
      {
        boosted: true,
      },
      { new: true }
    );
    res
      .status(201)
      .json({ data: savedBoostListing, success: true, updatedProduct });
  } catch (error) {
    console.error("Error boost listing", error);
    res.status(400).json({ message: error.message, success: false });
  }
};

// Get all boost listings
export const getBoostListings = async (req, res) => {
  try {
    const { endDate } = req.query; // Assuming you pass endDate as a query parameter
    const currentDate = new Date(); // Get the current date

    const boostListings = await BoostListingModel.find({
      endDate: { $gte: currentDate },
    }).populate("product"); // Populate the 'product' field

    res.status(200).json({ data: boostListings, success: true });
  } catch (error) {
    res.status(500).json({ message: error.message, success: false });
  }
};


export const getBoostListingsByCategory = async (req, res) => {
  try {
    // Find all documents with the specified category
    const { category } = req.query; // Assuming you pass endDate as a query parameter

    const boostListings = await BoostListingModel.find().populate('product'  ) ;

   
    const products = boostListings.filter(item => (item && item.product && item.product.category === category)); 

    // console.log('products'  , products)

    res.status(200).json({ data: products, success: true });

  } catch (error) {
    console.error('Error:', error);
    return res.status(400).json({ data: [], success: false  , message : error});
    // Return an empty array in case of error
  }
};

// Get a single boost listing by ID
export const getBoostListingById = async (req, res) => {
  const { id } = req.params;

  try {
    const boostListing = await BoostListingModel.findById(id);
    if (!boostListing) {
      return res.status(404).json({ message: "Boost listing not found" });
    }
    res.status(200).json(boostListing);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Update a boost listing by ID
export const updateBoostListingById = async (req, res) => {
  const { id } = req.params;

  try {
    const updatedBoostListing = await BoostListingModel.findByIdAndUpdate(
      id,
      req.body,
      {
        new: true,
      }
    );
    if (!updatedBoostListing) {
      return res.status(404).json({ message: "Boost listing not found" });
    }
    res.status(200).json(updatedBoostListing);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Delete a boost listing by ID
export const deleteBoostListingById = async (req, res) => {
  const { id } = req.params;

  try {
    const deletedBoostListing = await BoostListingModel.findByIdAndRemove(id);
    if (!deletedBoostListing) {
      return res.status(404).json({ message: "Boost listing not found" });
    }
    res.status(200).json({ message: "Boost listing deleted" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
