import Booking from "../models/Booking.model.js";
import MyClientsModel from "../models/MyClients.model.js";

// Create a new booking

export const createBooking = async (req, res) => {
  try {
    const { classId, userId } = req.body;

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    // Check if the client already exists
    const existingClient = await MyClientsModel.findOne({
      client: userId,
      // belongsTo: ,
    });
    if (!existingClient) {
      // Create a new client
      const newClient = new MyClients({ client: userId, belongsTo: classId });
      await newClient.save();
    }

    const newBooking = new Booking({ class: classId, user: userId });
    const savedBooking = await newBooking.save();

    res.status(201).json(savedBooking);
  } catch (error) {
    res.status(500).json({ message: "Could not create the booking", error });
  }
};

// Get all bookings
export const getBookings = async (req, res) => {
  try {
    const bookings = await Booking.find();

    res.status(200).json(bookings);
  } catch (error) {
    res.status(500).json({ message: "Could not fetch bookings", error });
  }
};

// Get booking by ID
export const getBookingById = async (req, res) => {
  try {
    const { id } = req.params;

    const booking = await Booking.findById(id);

    if (!booking) {
      return res.status(404).json({ message: "Booking not found" });
    }

    res.status(200).json(booking);
  } catch (error) {
    res.status(500).json({ message: "Could not fetch booking", error });
  }
};

// Update a booking by ID
export const updateBooking = async (req, res) => {
  try {
    const { id } = req.params;
    const updatedBooking = req.body;

    const result = await Booking.findByIdAndUpdate(id, updatedBooking, {
      new: true,
    });

    if (!result) {
      return res.status(404).json({ message: "Booking not found" });
    }

    res.status(200).json(result);
  } catch (error) {
    res.status(500).json({ message: "Could not update booking", error });
  }
};

// Delete a booking by ID
export const deleteBooking = async (req, res) => {
  try {
    const { id } = req.params;

    const result = await Booking.findByIdAndRemove(id);

    if (!result) {
      return res.status(404).json({ message: "Booking not found" });
    }

    res.status(204).json();
  } catch (error) {
    res.status(500).json({ message: "Could not delete booking", error });
  }
};
