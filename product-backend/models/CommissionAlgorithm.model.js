import mongoose from "mongoose";

// Define a schema for the formula model
const formulaSchema = new mongoose.Schema({
  a: {
    type: Number,
    required: true
  },
  b: {
    type: Number,
    required: true
  },
  c: {
    type: Number,
    required: true
  },
  d: {
    type: Number,
    required: true
  },
  e: {
    type: Number,
    required: true
  },
  f: {
    type: Number,
    required: true
  },
});

// Create a Mongoose model based on the schema
export default mongoose.model('CommissionFormula', formulaSchema);

