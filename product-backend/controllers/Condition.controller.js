// ConditionController.js
import Condition from "../models/Condition.model.js";

const createCondition = async (req, res) => {
  try {
    const { name } = req.body;

    if (!name) {
      return res.status(400).json({
        message: "Condition name is required",
      });
    }

    const newCondition = new Condition({ name });
    const savedCondition = await newCondition.save();

    res.status(201).json(savedCondition);
  } catch (err) {
    res.status(500).json({
      message: "Internal server error",
    });
  }
};

const getAllConditions = async (req, res) => {
  try {
    const conditions = await Condition.find();
    res.status(200).json(conditions);
  } catch (err) {
    res.status(500).json({
      message: "Internal server error",
    });
  }
};

const updateCondition = async (req, res) => {
  try {
    const { conditionId } = req.params;
    const { name } = req.body;

    const updatedCondition = await Condition.findByIdAndUpdate(
      conditionId,
      { name },
      { new: true }
    );

    if (!updatedCondition) {
      return res.status(404).json({
        message: "Condition not found",
      });
    }

    res.status(200).json(updatedCondition);
  } catch (err) {
    res.status(500).json({
      message: "Internal server error",
    });
  }
};

const deleteCondition = async (req, res) => {
  try {
    const { conditionId } = req.params;

    const deletedCondition = await Condition.findByIdAndDelete(conditionId);

    if (!deletedCondition) {
      return res.status(404).json({
        message: "Condition not found",
      });
    }

    res.status(200).json({
      message: "Condition deleted successfully",
    });
  } catch (err) {
    res.status(500).json({
      message: "Internal server error",
    });
  }
};

export { createCondition, getAllConditions, updateCondition, deleteCondition };
