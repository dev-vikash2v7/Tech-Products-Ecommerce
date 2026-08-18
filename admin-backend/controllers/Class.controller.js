import Class from "../models/Class.model.js";

// Create a new class
export const createClass = async (req, res) => {
  try {
    const {
      name,
      imageUrl,
      startTime,
      endTime,
      description,
      instructor,
      seats,
      pricePerPerson,
      location,
      category,
      currency,
      createdBy,
      isEvent,
      subcategory,
    } = req.body;
    const newClass = new Class({
      name: name,
      imageUrl: imageUrl,
      startTime: startTime,
      endTime: endTime,
      description: description,
      instructor: instructor,
      seats: seats,
      pricePerPerson: pricePerPerson,
      location: location,
      category: category,
      subcategory: subcategory,
      currency: currency,
      createdBy: createdBy,
      isEvent: isEvent,
    });

    const savedClass = await newClass.save();

    res.status(201).json(savedClass);
  } catch (error) {
    res.status(500).json({ message: "Could not create the class", error });
  }
};

// Get all classes
export const getClasses = async (req, res) => {
  try {
    const classes = await Class.find();

    res.status(200).json(classes);
  } catch (error) {
    res.status(500).json({ message: "Could not fetch classes", error });
  }
};

// Get all classes
export const getMyClasses = async (req, res) => {
  try {
    // should search instructor
    const classes = await Class.find({ instructor: req?.user });

    res.status(200).json(classes);
  } catch (error) {
    res.status(500).json({ message: "Could not fetch classes", error });
  }
};

export const getClassesCreatedByMe = async (req, res) => {
  try {
    // should search instructor
    const classes = await Class.find({ createdBy: req?.user });

    res.status(200).json(classes);
  } catch (error) {
    res.status(500).json({ message: "Could not fetch classes", error });
  }
};

// Get class by ID
export const getClassById = async (req, res) => {
  try {
    const { id } = req.params;

    const singleClass = await Class.findById(id);

    if (!singleClass) {
      return res.status(404).json({ message: "Class not found" });
    }

    res.status(200).json(singleClass);
  } catch (error) {
    res.status(500).json({ message: "Could not fetch class", error });
  }
};

// Update a class by ID
export const updateClass = async (req, res) => {
  try {
    const { id } = req.params;
    const updatedClass = req.body;

    const result = await Class.findByIdAndUpdate(id, updatedClass, {
      new: true,
    });

    if (!result) {
      return res.status(404).json({ message: "Class not found" });
    }

    res.status(200).json(result);
  } catch (error) {
    res.status(500).json({ message: "Could not update class", error });
  }
};

// Delete a class by ID
export const deleteClass = async (req, res) => {
  try {
    const { id } = req.params;

    const result = await Class.findByIdAndRemove(id);

    if (!result) {
      return res.status(404).json({ message: "Class not found" });
    }

    res.status(204).json();
  } catch (error) {
    res.status(500).json({ message: "Could not delete class", error });
  }
};
