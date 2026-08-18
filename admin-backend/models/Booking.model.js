import mongoose from "mongoose";
import mongoosePaginate from "mongoose-paginate";

const bookingSchema = new mongoose.Schema(
  {
    class: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Classes", // Reference to the Class model
      required: true,
    },
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Users", // Reference to the User model
      required: true,
    },
    transaction: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Transactions", // Reference to the Transaction model
    },
    reservationName: { type: String },
    total: { type: String },
    person: { type: Number },
    // You can add more fields related to bookings if needed
  },
  {
    timestamps: true, // This will add createdAt and updatedAt fields
  }
);

bookingSchema.plugin(mongoosePaginate);

const Booking = mongoose.model("Bookings", bookingSchema);

export default Booking;
