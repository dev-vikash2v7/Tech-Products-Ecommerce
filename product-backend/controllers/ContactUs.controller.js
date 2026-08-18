import ContactUs from "../models/ContactUs.model.js";

const getContactUs = async (req, res) => {
  try {
    const contactUs = await ContactUs.findOne();
    if (!contactUs) {
      return res.status(404).json({ message: "Privacy Policy not found" });
    }
    res.status(200).json({ email: contactUs.email });
  } catch (error) {
    res.status(500).json({ message: "Internal server error" });
  }
};

const updateContactUs = async (req, res) => {
  try {
    const { email } = req.body;
    let contactUs = await ContactUs.findOne();
    if (!contactUs) {
      contactUs = new ContactUs({ email });
    } else {
      contactUs.email = email;
    }
    await contactUs.save();
    res.status(200).json({ message: "ContactUs email updated successfully" });
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Internal server error" });
  }
};

export { getContactUs, updateContactUs };
