// controllers/termsAndConditionsController.js
import TermsAndConditions from "../models/TermsAndConditions.model.js";

// GET the current Terms and Conditions URL
const getTermsAndConditions = async (req, res) => {
  try {
    const termsAndConditions = await TermsAndConditions.findOne();
    if (!termsAndConditions) {
      return res
        .status(404)
        .json({ message: "Terms and Conditions not found" });
    }
    res.status(200).json({ url: termsAndConditions.url });
  } catch (error) {
    res.status(500).json({ message: "Internal server error" });
  }
};

// PUT to update the Terms and Conditions URL
const updateTermsAndConditions = async (req, res) => {
  try {
    const { url } = req.body;
    let termsAndConditions = await TermsAndConditions.findOne();
    if (!termsAndConditions) {
      termsAndConditions = new TermsAndConditions({ url });
    } else {
      termsAndConditions.url = url;
    }
    await termsAndConditions.save();
    res
      .status(200)
      .json({ message: "Terms and Conditions URL updated successfully" });
  } catch (error) {
    res.status(500).json({ message: "Internal server error" });
  }
};

export {
    getTermsAndConditions,
    updateTermsAndConditions,
}