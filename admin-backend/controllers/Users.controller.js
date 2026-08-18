import bcrypt from "bcryptjs";
import User from "../models/User.model.js";
import {
  generateAccessToken,
  generateRefreshToken,
} from "../middlewares/Token.js";
import Booking from "../models/Booking.model.js";
import Class from "../models/Class.model.js";

// Function to sign up a new user
export const signup = async (req, res) => {
  try {
    const {
      firstName,
      lastName,
      email,
      phone,
      role,
      primaryLocation,
      profileImageUrl,
    } = req.body;

    if (phone) {
      const existingUser = await User.findOne({ phone });
      if (existingUser) {
        return res
          .status(400)
          .json({ message: "User already exists with this phone" });
      }
    } else {
      const existingUser = await User.findOne({ email });
      if (existingUser) {
        return res
          .status(400)
          .json({ message: "User already exists with this email" });
      }
    }

    // Hash the password before saving it to the database
    // const hashedPassword = await bcrypt.hash(password, 12);

    // Create a new user document
    const newUser = new User({
      firstName,
      lastName,
      email,
      role,
      primaryLocation,
    });

    if (phone) {
      newUser.phone = phone;
    }

    if (profileImageUrl) {
      newUser.profileImageUrl = profileImageUrl;
    }

    // Save the user to the database
    await newUser.save();

    // Generate an access token
    const accessToken = generateAccessToken(newUser);

    // Generate a refresh token
    const refreshToken = generateRefreshToken(newUser);

    // Respond with the tokens
    res.status(201).json({ accessToken, refreshToken, newUser });
  } catch (error) {
    console.error("Signup error:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};

// Function to sign in a user
export const signin = async (req, res) => {
  try {
    const { email, password } = req.body;
    // Check if the user exists with the provided email
    const user = await User.findOne({ email }).populate("bookings");
    if (!user) {
      return res.status(400).json({ message: "User not found" });
    }

    // Check if the password is correct
    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid) {
      return res.status(401).json({ message: "Invalid password" });
    }

    // Generate an access token
    const accessToken = generateAccessToken(user);

    // Generate a refresh token
    const refreshToken = generateRefreshToken(user);

    // Respond with the tokens
    res.status(200).json({ accessToken, refreshToken, user });
  } catch (error) {
    console.error("Signin error:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};

export const signinWithoutPassword = async (req, res) => {
  try {
    const { email } = req.body;
    
    // Check if the user exists with the provided email
    const user = await User.findOne({ email }).populate("bookings");
    if (!user) {
      return res.status(400).json({ message: "User not found" });
    }

    // Generate an access token
    const accessToken = generateAccessToken(user);

    // Generate a refresh token
    const refreshToken = generateRefreshToken(user);

    // Respond with the tokens
    res.status(200).json({ accessToken, refreshToken, user });
  } catch (error) {
    console.error("Signin error:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};

// Controller function to fetch the user's profile data
export const fetchUserProfile = async (req, res) => {
  try {
    // Get the authenticated user from the request (assuming you have middleware for user authentication)
    const user = req.user; // Assuming the authenticated user is stored in the 'user' property of the request

    if (!user) {
      return res.status(401).json({ message: "User not authenticated" });
    }

    // Fetch the user's profile data
    const userProfile = await User.findById(user._id)
      .populate({
        path: "bookings",
        populate: {
          path: "class",
          model: "Classes",
        },
      })
      .populate({
        path: "classes",
        populate: {
          path: "instructor",
          model: "Users", // Assuming your instructor model is named "Users"
        },
      });

    if (!userProfile) {
      return res.status(404).json({ message: "User profile not found" });
    }

    // Return the user's profile data in the response
    res.status(200).json(userProfile);
  } catch (error) {
    console.error("Fetch user profile error:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};

// Function to update user information
export const updateUser = async (req, res) => {
  try {
    const {
      firstName,
      lastName,
      phone,
      primaryLocation,
      role,
      mainCategory,
      subCategory,
      phoneIsWhatsapp,
      website,
      instagramHandle,
      bio,
      profileImageUrl,
      email,
    } = req.body;

    const user = req.user;

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    // Check if the provided email is already in use by another user
    if (email && email !== user.email) {
      const existingUser = await UserModel.findOne({ email });
      if (existingUser) {
        return res.status(400).json({ message: "Email is already in use" });
      }
    }

    // Update user fields if they are provided in the request
    if (firstName) {
      user.firstName = firstName;
    }
    if (lastName) {
      user.lastName = lastName;
    }
    if (phone) {
      user.phone = phone;
    }
    if (primaryLocation) {
      user.primaryLocation = primaryLocation;
    }
    if (role) {
      user.role = role;
    }
    if (role && user.availableRoles.indexOf(role) === -1) {
      user.availableRoles.push(role);
    }
    if (mainCategory) {
      user.mainCategory = mainCategory;
    }
    if (subCategory) {
      user.subCategory = subCategory;
    }
    if (phoneIsWhatsapp) {
      user.phoneIsWhatsapp = phoneIsWhatsapp;
    }
    if (website) {
      user.website = website;
    }
    if (instagramHandle) {
      user.instagramHandle = instagramHandle;
    }
    if (bio) {
      user.bio = bio;
    }
    if (profileImageUrl) {
      user.profileImageUrl = profileImageUrl;
    }
    if (email) {
      user.email = email;
    }

    // Save the updated user to the database
    await user.save();

    res.status(200).json({ message: "User updated successfully", user });
  } catch (error) {
    console.error("Update user error:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};

export const removeBooking = async (req, res) => {
  try {
    const user = req.user;

    const { bookingId } = req.body;
    console.log(bookingId);
    console.log(user.bookings);

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    const index = user.bookings.findIndex(
      (booking) => booking._id.toString() === bookingId
    );

    console.log(index);

    if (index !== -1) {
      user.bookings.splice(index, 1);
      await user.save();

      // Delete the booking document
      await Booking.findByIdAndRemove(bookingId);

      console.log(user);

      return res.status(200).json({ message: "Booking cancelled", user });
    } else {
      return res
        .status(404)
        .json({ message: "Booking not found in user's bookings" });
    }
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: "Internal server error" });
  }
};

export const getAllBookings = async (req, res) => {
  try {
    const page = req.query.page || 1; // Get the page number from the query parameters (default to page 1)
    const limit = req.query.limit || 10; // Get the number of bookings per page from the query parameters (default to 10)

    // You can add more filter and search options here based on your requirements
    const { classId, userId, query, startDate, endDate } = req.query;

    // Define filter criteria based on query parameters
    const filterCriteria = {};

    // Define search criteria based on query parameters
    const searchCriteria = {};

    if (classId) {
      filterCriteria.class = classId;
    }

    if (userId) {
      filterCriteria.user = userId;
    }

    // Perform a case-insensitive search for _id if a valid query is provided
    if (query) {
      // Validate that query is in a valid ObjectId format
      const objectIdRegex = /^[0-9a-fA-F]{24}$/;
      if (objectIdRegex.test(query)) {
        searchCriteria._id = query;
      } else {
        // Handle the case where query is not a valid ObjectId
        console.error("Invalid ObjectId format:", query);
        return res.status(200).json({
          docs: [],
          totalDocs: 0,
          limit: limit,
          page: page,
          totalPages: 0,
        });
      }
    }

    // Add date filtering criteria
    if (startDate && endDate) {
      const dateRegex = /^\d{4}-\d{2}-\d{2}$/; // yyyy-MM-dd format
      if (dateRegex.test(startDate) && dateRegex.test(endDate)) {
        // Add date range criteria
        filterCriteria.createdAt = {
          $gte: new Date(startDate + "T00:00:00.000Z"), // Start of the day
          $lt: new Date(endDate + "T23:59:59.999Z"), // End of the day
        };
      } else {
        console.error("Invalid date format. Use yyyy-MM-dd format.");
        return res.status(200).json({
          docs: [],
          totalDocs: 0,
          limit: limit,
          page: page,
          totalPages: 0,
        });
      }
    }

    // Combine filter and search criteria
    const combinedCriteria = {
      ...filterCriteria,
      ...searchCriteria,
    };

    // Use the paginate method to fetch paginated bookings
    const bookings = await Booking.paginate(combinedCriteria, {
      page,
      limit,
      populate: [
        { path: "class", model: "Classes" }, // Populate the 'class' field
        { path: "user", model: "Users" }, // Populate the 'user' field
        { path: "transaction", model: "Transactions" }, // Populate the 'user' field
      ],
    });

    // Return the paginated list of bookings in the response
    return res.status(200).json(bookings);
  } catch (err) {
    console.error("Error in getAllBookings:", err);
    return res.status(500).json({});
  }
};

// Function to get a booking by ID
export const getBookingById = async (req, res) => {
  try {
    const { bookingId } = req.params;

    // Fetch the booking details from the database based on the bookingId
    const booking = await Booking.findById(bookingId);

    // Check if the booking with the provided bookingId exists
    if (!booking) {
      return res.status(404).json({ error: "Booking not found" });
    }

    // Return the booking details in the response
    return res.status(200).json(booking);
  } catch (err) {
    console.error("Error in getBookingById:", err);
    return res.status(500).json({ error: "Internal server error" });
  }
};

// Get all classes
export const getTodaysClasses = async (req, res) => {
  try {
    const page = req.query.page || 1; // Get the page number from the query parameters (default to page 1)
    const limit = req.query.limit || 10; // Get the number of classes per page from the query parameters (default to 10)

    // Determine the start and end dates for today
    const now = new Date();
    const startOfDay = new Date(now.setHours(0, 0, 0, 0));
    const endOfDay = new Date(now.setHours(23, 59, 59, 999));

    // Define filter criteria
    const { query, category, location, time, createdBy } = req.body;
    const { instructor } = req.query;
    const filterCriteria = {
      startTime: {
        $gte: startOfDay,
        $lte: endOfDay,
      },
    };

    if (time) {
      const [startTimeStr, endTimeStr] = time.split(" - ");
      const startTime = new Date(startOfDay);
      const endTime = new Date(endOfDay);

      // Update start and end times based on the provided time range
      startTime.setHours(
        parseInt(startTimeStr.split(":")[0], 10),
        parseInt(startTimeStr.split(":")[1], 10)
      );
      endTime.setHours(
        parseInt(endTimeStr.split(":")[0], 10),
        parseInt(endTimeStr.split(":")[1], 10)
      );

      filterCriteria.endTime = {};

      // Add start and end time conditions to filterCriteria
      filterCriteria.startTime.$gte = startTime;
      filterCriteria.endTime.$lte = endTime;
    }

    if (instructor) {
      // Fetch the user data for the provided instructor ID
      const instructorData = await User.findById(instructor);

      // Check if the user data is found
      if (instructorData) {
        // Update the filterCriteria with the user data
        filterCriteria.instructor = instructorData;

      } else {
        // Handle the case where user data is not found (optional)
        return res.status(404).json({ error: "Instructor not found" });
      }
    }
    if (createdBy) {
      filterCriteria.createdBy = createdBy;
    }

    const searchCriteria = query ? {     name: { $regex: query, $options: "i" },    }  : {};

    const categoryCriteria = category    ? {        category: category, } : {};

    const locationCriteria = location ? {      location: location,    } : {};

    
    // Combine filter and search criteria
    const combinedCriteria = {
      ...filterCriteria,
      ...searchCriteria,
      ...categoryCriteria,
      ...locationCriteria,
    };

    // console.log('Combined Crieteria : '  , combinedCriteria)

    // Use the paginate method to fetch paginated classes
    const classes = await Class.paginate(combinedCriteria, {
      page,
      limit,
    });



    // Manually populate the 'instructor' field
    for (const classItem of classes.docs) {
      const instructorDoc = await User.findById(classItem.instructor);

      // console.log('instructorDoc : ' ,instructorDoc)
      classItem.instructor = instructorDoc;  
    }

    // console.log('classes : ' ,classes)

    // Return the paginated list of classes in the response
    return res.status(200).json(classes);

  } catch (err) {
    console.error("Error in getTodaysClasses:", err);
    return res.status(500).json({ error: "Internal server error" });
  }
};








export const getMapPointers = async (req, res) => {
  try {
    // Fetch users and their coordinates
    const users = await User.find(
      { role: { $in: ["INDIVIDUAL", "BUSINESS"] } },
      "firstName lastName storeLocation"
    );

    // Extract and return the relevant data
    const userCoordinates = users.map((user) => ({
      firstName: user.firstName,
      lastName: user.lastName,
      storeLocation: user.storeLocation,
    }));

    res.json(userCoordinates);
  } catch (error) {
    console.error('getMapPointers : ' , error);
    res.status(500).json({ error: "Internal Server Error" });
  }
};

export const getThisWeeksClasses = async (req, res) => {
  try {
    const page = req.query.page || 1; // Get the page number from the query parameters (default to page 1)
    const limit = req.query.limit || 10; // Get the number of classes per page from the query parameters (default to 10)

    // Determine the start and end dates for this week
    const now = new Date();
    const startOfWeek = new Date(now);
    startOfWeek.setHours(0, 0, 0, 0);
    const endOfWeek = new Date(now);
    endOfWeek.setDate(endOfWeek.getDate() + (7 - endOfWeek.getDay())); // Set the end to the upcoming Sunday
    endOfWeek.setHours(23, 59, 59, 999);

    // Define filter criteria
    const { instructor, query, category, location, time } = req.body;
    const filterCriteria = {
      startTime: {
        $gte: startOfWeek,
        $lte: endOfWeek,
      },
    };

    if (time) {
      const [startTimeStr, endTimeStr] = time.split(" - ");
      const startTime = new Date(startOfWeek);
      const endTime = new Date(endOfWeek);

      // Update start and end times based on the provided time range
      startTime.setHours(
        parseInt(startTimeStr.split(":")[0], 10),
        parseInt(startTimeStr.split(":")[1], 10)
      );
      endTime.setHours(
        parseInt(endTimeStr.split(":")[0], 10),
        parseInt(endTimeStr.split(":")[1], 10)
      );

      filterCriteria.endTime = {};

      // Add start and end time conditions to filterCriteria
      filterCriteria.startTime.$gte = startTime;
      filterCriteria.endTime.$lte = endTime;
    }

    if (instructor) {
      // Fetch the user data for the provided instructor ID
      const instructorData = await User.findById(instructor);

      // Check if the user data is found
      if (instructorData) {
        // Update the filterCriteria with the user data
        filterCriteria.instructor = instructorData;
      } else {
        // Handle the case where user data is not found (optional)
        return res.status(404).json({ error: "Instructor not found" });
      }
    }

    const searchCriteria = query
      ? {
          name: { $regex: query, $options: "i" },
        }
      : {};

    const categoryCriteria = category
      ? {
          category: category,
        }
      : {};

    const locationCriteria = location
      ? {
          location: location,
        }
      : {};

    // Combine filter and search criteria
    const combinedCriteria = {
      ...filterCriteria,
      ...searchCriteria,
      ...categoryCriteria,
      ...locationCriteria,
    };

    // Use the paginate method to fetch paginated classes
    const classes = await Class.paginate(combinedCriteria, {
      page,
      limit,
    });

    // Manually populate the 'instructor' field
    for (const classItem of classes.docs) {
      const instructorDoc = await User.findById(classItem.instructor);
      classItem.instructor = instructorDoc;
    }

    // Return the paginated list of classes in the response
    return res.status(200).json(classes);
  } catch (err) {
    console.error("Error in getThisWeeksClasses:", err);
    return res.status(500).json({ error: "Internal server error" });
  }
};

export const getThisMonthsClasses = async (req, res) => {
  try {
    const page = req.query.page || 1; // Get the page number from the query parameters (default to page 1)
    const limit = req.query.limit || 10; // Get the number of classes per page from the query parameters (default to 10)

    // Determine the start and end dates for this month
    const now = new Date();
    const startOfMonth = new Date(
      now.getFullYear(),
      now.getMonth(),
      1,
      0,
      0,
      0,
      0
    );
    const endOfMonth = new Date(
      now.getFullYear(),
      now.getMonth() + 1,
      0,
      23,
      59,
      59,
      999
    );

    // Define filter criteria
    const { instructor, query, category, location, time } = req.body;
    const filterCriteria = {
      startTime: {
        $gte: startOfMonth,
        $lte: endOfMonth,
      },
    };

    if (time) {
      const [startTimeStr, endTimeStr] = time.split(" - ");
      const startTime = new Date(startOfMonth);
      const endTime = new Date(endOfMonth);

      // Update start and end times based on the provided time range
      startTime.setHours(
        parseInt(startTimeStr.split(":")[0], 10),
        parseInt(startTimeStr.split(":")[1], 10)
      );
      endTime.setHours(
        parseInt(endTimeStr.split(":")[0], 10),
        parseInt(endTimeStr.split(":")[1], 10)
      );

      filterCriteria.endTime = {};

      // Add start and end time conditions to filterCriteria
      filterCriteria.startTime.$gte = startTime;
      filterCriteria.endTime.$lte = endTime;
    }

    if (instructor) {
      // Fetch the user data for the provided instructor ID
      const instructorData = await User.findById(instructor);

      // Check if the user data is found
      if (instructorData) {
        // Update the filterCriteria with the user data
        filterCriteria.instructor = instructorData;
      } else {
        // Handle the case where user data is not found (optional)
        return res.status(404).json({ error: "Instructor not found" });
      }
    }

    const searchCriteria = query
      ? {
          name: { $regex: query, $options: "i" },
        }
      : {};

    const categoryCriteria = category
      ? {
          category: category,
        }
      : {};

    const locationCriteria = location
      ? {
          location: location,
        }
      : {};

    // Combine filter and search criteria
    const combinedCriteria = {
      ...filterCriteria,
      ...searchCriteria,
      ...categoryCriteria,
      ...locationCriteria,
    };

    // Use the paginate method to fetch paginated classes
    const classes = await Class.paginate(combinedCriteria, {
      page,
      limit,
    });

    // Manually populate the 'instructor' field
    for (const classItem of classes.docs) {
      const instructorDoc = await User.findById(classItem.instructor);
      classItem.instructor = instructorDoc;
    }

    // Return the paginated list of classes in the response
    return res.status(200).json(classes);
  } catch (err) {
    console.error("Error in getThisMonthsClasses:", err);
    return res.status(500).json({ error: "Internal server error" });
  }
};

export const getClassesForMonth = async (req, res) => {
  try {
    const page = req.query.page || 1;
    const limit = req.query.limit || 10;

    // Get the month and year from the request parameters
    const { month, year } = req.params;

    // Validate month and year
    if (!isValidMonth(month) || !isValidYear(year)) {
      return res.status(400).json({ error: "Invalid month or year" });
    }

    // Determine the start and end dates for the provided month and year
    const startOfMonth = new Date(year, month - 1, 1, 0, 0, 0, 0);
    const endOfMonth = new Date(year, month, 0, 23, 59, 59, 999);

    // Define filter criteria
    const { instructor, query, category, location, time } = req.body;
    const filterCriteria = {
      startTime: {
        $gte: startOfMonth,
        $lte: endOfMonth,
      },
    };

    if (instructor) {
      // Fetch the user data for the provided instructor ID
      const instructorData = await User.findById(instructor);

      // Check if the user data is found
      if (instructorData) {
        // Update the filterCriteria with the user data
        filterCriteria.instructor = instructorData;
      } else {
        // Handle the case where user data is not found (optional)
        return res.status(404).json({ error: "Instructor not found" });
      }
    }

    const searchCriteria = query
      ? {
          name: { $regex: query, $options: "i" },
        }
      : {};

    const categoryCriteria = category
      ? {
          category: category,
        }
      : {};

    const locationCriteria = location
      ? {
          location: location,
        }
      : {};

    const combinedCriteria = {
      ...filterCriteria,
      ...searchCriteria,
      ...categoryCriteria,
      ...locationCriteria,
    };

    // Use the paginate method to fetch paginated classes
    const classes = await Class.paginate(combinedCriteria, {
      page,
      limit,
    });

    // Manually populate the 'instructor' field
    for (const classItem of classes.docs) {
      const instructorDoc = await User.findById(classItem.instructor);
      classItem.instructor = instructorDoc;
    }

    // Return the paginated list of classes in the response
    return res.status(200).json(classes);
  } catch (err) {
    console.error("Error in getClassesForMonth:", err);
    return res.status(500).json({ error: "Internal server error" });
  }
};

// Helper functions to validate month and year
const isValidMonth = (month) => {
  return !isNaN(month) && month >= 1 && month <= 12;
};

const isValidYear = (year) => {
  return !isNaN(year) && year >= 1970; // You can adjust the minimum year as needed
};

export const getUpcomingClasses = async (req, res) => {
  try {
    const page = req.query.page || 1;
    const limit = req.query.limit || 10;

    // Determine the start date as tomorrow
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    const startOfUpcoming = new Date(
      tomorrow.getFullYear(),
      tomorrow.getMonth(),
      tomorrow.getDate(),
      0,
      0,
      0,
      0
    );

    // Determine the end date for the rest of the month
    const endOfMonth = new Date(
      tomorrow.getFullYear(),
      tomorrow.getMonth() + 1,
      0,
      23,
      59,
      59,
      999
    );

    const filterCriteria = {
      startTime: {
        $gte: startOfUpcoming,
        $lte: endOfMonth,
      },
    };

    // Combine filter and other criteria
    const { query, category, location, time } = req.body;
    const { instructor } = req.query;

    if (time) {
      const [startTimeStr, endTimeStr] = time.split(" - ");
      const startTime = new Date(startOfMonth);
      const endTime = new Date(endOfMonth);

      // Update start and end times based on the provided time range
      startTime.setHours(
        parseInt(startTimeStr.split(":")[0], 10),
        parseInt(startTimeStr.split(":")[1], 10)
      );
      endTime.setHours(
        parseInt(endTimeStr.split(":")[0], 10),
        parseInt(endTimeStr.split(":")[1], 10)
      );

      filterCriteria.endTime = {};

      // Add start and end time conditions to filterCriteria
      filterCriteria.startTime.$gte = startTime;
      filterCriteria.endTime.$lte = endTime;
    }

    if (instructor) {
      // Fetch the user data for the provided instructor ID
      const instructorData = await User.findById(instructor);

      // Check if the user data is found
      if (instructorData) {
        // Update the filterCriteria with the user data
        filterCriteria.instructor = instructorData;
      } else {
        // Handle the case where user data is not found (optional)
        return res.status(404).json({ error: "Instructor not found" });
      }
    }

    const searchCriteria = query
      ? {
          name: { $regex: query, $options: "i" },
        }
      : {};

    const categoryCriteria = category
      ? {
          category: category,
        }
      : {};

    const locationCriteria = location
      ? {
          location: location,
        }
      : {};

    const combinedCriteria = {
      ...filterCriteria,
      ...searchCriteria,
      ...categoryCriteria,
      ...locationCriteria,
    };

    // Use the paginate method to fetch paginated classes
    const classes = await Class.paginate(combinedCriteria, {
      page,
      limit,
    });

    // Manually populate the 'instructor' field
    for (const classItem of classes.docs) {
      const instructorDoc = await User.findById(classItem.instructor);
      classItem.instructor = instructorDoc;
    }

    // Return the paginated list of classes in the response
    return res.status(200).json(classes);
  } catch (err) {
    console.error("Error in getUpcomingClasses:", err);
    return res.status(500).json({ error: "Internal server error" });
  }
};


export const getUsersWithRoleAndCategory = async (req, res) => {
  try {
    const { role, mainCategory } = req.body;
    const cleanedMainCategory = mainCategory.replace(" INSTRUCTORS", "");

    // Find users that match the criteria
    const users = await User.find({ role, mainCategory: cleanedMainCategory });

    // Return the list of matching users in the response
    res.status(200).json(users);
  } catch (error) {
    console.error("Error fetching users:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};

export const getUsersWithRoleAndCategory2 = async (req, res) => {
  try {
    const { role, mainCategory } = req.body;

    // Find users that match the criteria
    const users = await User.find({role : role, mainCategory : mainCategory});

    // // Return the list of matching users in the response
    res.status(200).json({users});

  } catch (error) {
    console.log("Error fetching users:", error);
    res.status(400).json({ message: error.message });
  }
};

export const getAllClassTimeRanges = async (req, res) => {
  try {
    // Fetch all classes from the database
    const classes = await Class.find();

    // Use a Set to store unique time ranges
    const uniqueTimeRanges = new Set();

    // Map classes to their time ranges in "hh:mm - hh:mm" format
    classes.forEach((classItem) => {
      const startTime = new Date(classItem.startTime);
      const endTime = new Date(classItem.endTime);

      // Format start and end times as "hh:mm"
      const formattedStartTime = `${String(startTime.getHours()).padStart(
        2,
        "0"
      )}:${String(startTime.getMinutes()).padStart(2, "0")}`;
      const formattedEndTime = `${String(endTime.getHours()).padStart(
        2,
        "0"
      )}:${String(endTime.getMinutes()).padStart(2, "0")}`;

      // Construct the time range in "hh:mm - hh:mm" format
      const timeRange = `${formattedStartTime} - ${formattedEndTime}`;

      // Add the time range to the Set to ensure uniqueness
      uniqueTimeRanges.add(timeRange);
    });

    // Convert the Set back to an array
    const timeRanges = Array.from(uniqueTimeRanges);

    res.status(200).json(timeRanges);
  } catch (error) {
    console.error("Error fetching classes:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};
