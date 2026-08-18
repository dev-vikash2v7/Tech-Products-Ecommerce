import BusinessInstructorModel from "../models/BusinessInstructor.model.js";

// Get all business instructors
export const getAllBusinessInstructorsDropDown = async (req, res) => {
  try {
    const businessInstructors = await BusinessInstructorModel.find({
      belongsTo: req.user?._id,
    });

    // makke the response an array of object that has two values 1 value 2 label
    const businessInstructorsOptions = businessInstructors.map(
      (instructor) => ({
        value: instructor._id,
        label: instructor.name,
      })
    );

    res.json({
      success: true,
      data: businessInstructorsOptions,
      message: "Business instructors fetched successfully",
    });
  } catch (error) {
    res.status(500).json({ message: error.message, success: false });
  }
};

// Get a specific business instructor by ID
export const getBusinessInstructorById = async (req, res) => {
  try {
    const businessInstructor = await BusinessInstructorModel.findById(
      req.params.id
    );
    res.json(businessInstructor);
  } catch (error) {
    res.status(404).json({ message: "Business instructor not found" });
  }
};

// Create a new business instructor
export const createBusinessInstructor = async (req, res) => {
  const businessInstructor = new BusinessInstructorModel(req.body);

  try {
    const newBusinessInstructor = await businessInstructor.save();
    res.status(201).json(newBusinessInstructor);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// Update a business instructor by ID
export const updateBusinessInstructor = async (req, res) => {
  try {
    const updatedBusinessInstructor =
      await BusinessInstructorModel.findByIdAndUpdate(req.params.id, req.body, {
        new: true,
      });
    res.json(updatedBusinessInstructor);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// Delete a business instructor by ID
export const deleteBusinessInstructor = async (req, res) => {
  try {
    await BusinessInstructorModel.findByIdAndDelete(req.params.id);
    res.json({ message: "Business instructor deleted successfully" });
  } catch (error) {
    res.status(404).json({ message: "Business instructor not found" });
  }
};
