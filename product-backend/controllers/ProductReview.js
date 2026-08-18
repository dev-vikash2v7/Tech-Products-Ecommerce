import ProductsReview from "../models/ProductReview.js"; // Update the path accordingly

// Create a new review
const createReview = async (req, res) => {
  try {
    const { productId, reviewFor, stars, review } = req.body;
    const newReview = await ProductsReview.create({
      productId,
      reviewBy: req?.user,
      reviewFor: reviewFor,
      stars,
      review,
    });
    res.status(201).json(newReview);
  } catch (error) {
    res
      .status(500)
      .json({ message: "An error occurred while creating the review." });
  }
};

// Get all reviews
const getAllReviews = async (req, res) => {
  try {
    const reviews = await ProductsReview.find();
    res.status(200).json(reviews);
  } catch (error) {
    res
      .status(500)
      .json({ message: "An error occurred while fetching the reviews." });
  }
};





// Get all reviews of a user
const getMyReviews = async (req, res) => {
  try {
    
    const reviews = await ProductsReview.find({
      reviewBy: req?.user,
    })
      .populate("productId")
      .populate("reviewFor");
    res.status(200).json({ data: reviews, success: true });
  } catch (error) {
    res.status(500).json({
      message: "An error occurred while fetching the reviews.",
      success: false,
    });
  }
};




const getUserReviews = async (req, res) => {
  try {

    const { id } = req.params;

    const reviews = await ProductsReview.find({
      reviewBy: id,
    })
      .populate("productId")
      .populate("reviewBy");

    res.status(200).json({ data: reviews, success: true });
  } catch (error) {
    res.status(500).json({
      message: "An error occurred while fetching the reviews.",
      success: false,
    });
  }
};










// Get a specific review by ID
const getReviewById = async (req, res) => {
  try {
    const { id } = req.params;
    const review = await ProductsReview.findById(id);
    if (!review) {
      return res.status(404).json({ message: "Review not found." });
    }
    res.status(200).json(review);
  } catch (error) {
    res
      .status(500)
      .json({ message: "An error occurred while fetching the review." });
  }
};

// Update a review by ID
const updateReview = async (req, res) => {
  try {
    const { id } = req.params;
    const { stars, review } = req.body;
    const updatedReview = await ProductsReview.findByIdAndUpdate(
      id,
      { stars, review },
      { new: true }
    );
    if (!updatedReview) {
      return res.status(404).json({ message: "Review not found." });
    }
    res.status(200).json(updatedReview);
  } catch (error) {
    res
      .status(500)
      .json({ message: "An error occurred while updating the review." });
  }
};

// Delete a review by ID
const deleteReview = async (req, res) => {
  try {
    const { id } = req.params;
    const deletedReview = await ProductsReview.findByIdAndRemove(id);
    if (!deletedReview) {
      return res.status(404).json({ message: "Review not found." });
    }
    res.status(200).json({ message: "Review deleted successfully." });
  } catch (error) {
    res
      .status(500)
      .json({ message: "An error occurred while deleting the review." });
  }
};

export {
  createReview,
  getAllReviews,
  getReviewById,
  updateReview,
  deleteReview,
  getMyReviews,
  getUserReviews
};
