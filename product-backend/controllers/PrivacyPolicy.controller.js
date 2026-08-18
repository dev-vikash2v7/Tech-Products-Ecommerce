import PrivacyPolicy from "../models/PrivacyPolicy.model.js";

const getPrivacyPolicy = async (req, res) => {
  try {
    const privacyPolicy = await PrivacyPolicy.findOne();
    if (!privacyPolicy) {
      return res.status(404).json({ message: "Privacy Policy not found" });
    }
    res.status(200).json({ url: privacyPolicy.url });
  } catch (error) {
    res.status(500).json({ message: "Internal server error" });
  }
};

const updatePrivacyPolicy = async (req, res) => {
  try {
    const { url } = req.body;
    let privacyPolicy = await PrivacyPolicy.findOne();
    if (!privacyPolicy) {
      privacyPolicy = new PrivacyPolicy({ url });
    } else {
      privacyPolicy.url = url;
    }
    await privacyPolicy.save();
    res
      .status(200)
      .json({ message: "Privacy Policy URL updated successfully" });
  } catch (error) {
    res.status(500).json({ message: "Internal server error" });
  }
};

export { getPrivacyPolicy, updatePrivacyPolicy };
