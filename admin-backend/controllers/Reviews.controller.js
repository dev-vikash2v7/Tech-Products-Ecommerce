
import { error, success } from "../constants.js";

import Review from "../models/Review.model.js";

const createReview = async (req, res) => {

  try {
    const {
      instructor_name,
      content,
      rating,
    } = req.body;


    let newReview = new Review({
      instructor_name,
      content,
      rating,
    });

    newReview = await newReview.save();
 
    // console.log('NEW', newReview)

    res.status(201).json({
      newReview,
      message: success.REVIEW_CREATED,
    });
  } catch (err) {

    console.log('ERROR Create Review : ' , err)
    res.status(500).json({
      message: err.message,
    });
  }
};



const getAllReviews = async (req, res) => {
  try {

    const reviews = await Review.find();
    res.status(200).json({ reviews });
  } catch (err) {
    res.status(500).json({
      message: error.INTERNAL_SERVER_ERROR,
    });
  }
};

export {
  createReview,
  getAllReviews
};
