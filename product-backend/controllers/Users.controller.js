import User from "../models/User.model.js";

import { error, success } from "../constants.js";

const updateUserProfile = async (req, res) => {
  try {
    const { firstName, lastName, email, profileImageUrl } = req.body;
    console.log("req.body update", req.body, req.user);
    if (!firstName && !lastName && !email && !profileImageUrl) {
      console.log("At least one parameter is required");
      return res.status(400).json({
        message: "At least one parameter is required",
      });
    }

    const update = {};

    const user = await User.findByIdAndUpdate(
      req.user,
      {
        firstName: firstName,
        lastName: lastName,
        email: email,
        profileImageUrl: profileImageUrl,
      },
      { new: true }
    );

    console.log("tedgc", user);
    res.status(200).json({
      user,
      message: success.UPDATE_PROFILE,
    });
  } catch (err) {
    res.status(500).json({
      message: error.INTERNAL_SERVER_ERROR,
    });
  }
};

const updateUser = async (req, res) => {
  try {
    const updatedUser = await User.findByIdAndUpdate(req.user._id, req.body, {
      new: true,
    });
    console.log("testvsd", updatedUser);
    res.status(200).json({
      user: updatedUser,
      message: success.UPDATE_PROFILE,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({
      message: error.INTERNAL_SERVER_ERROR,
    });
  }
};

const getUserFavorites = async (req, res) => {
  try {
    const user = await User.findById(req.user).populate("favourites");

    if (!user) {
      return res.status(404).json({
        message: error.USER_NOT_FOUND,
      });
    }

    const responseData = {
      data: user.favourites ? user.favourites : [],
    };

    res.status(200).json(responseData);
  } catch (err) {
    res.status(500).json({
      message: error.INTERNAL_SERVER_ERROR,
    });
  }
};

const toggleFavorite = async (req, res) => {
  try {
    const userId = req.user; // Assuming you extract user ID from the request
    const productId = req.body.productId; // Assuming you provide the product ID in the request body

    const user = await User.findById(userId);

    if (!user) {
      return res.status(404).json({
        message: error.USER_NOT_FOUND,
      });
    }

    const favoriteIndex = user.favourites.indexOf(productId);

    if (favoriteIndex !== -1) {
      // Product exists in favorites, remove it
      user.favourites.splice(favoriteIndex, 1);
    } else {
      // Product doesn't exist in favorites, add it
      user.favourites.push(productId);
    }

    await user.save();

    const updatedUser = await User.findById(userId);

    res.status(200).json({
      user: updatedUser,
      message: success.UPDATE_FAVORITES,
    });
  } catch (err) {
    res.status(500).json({
      message: error.INTERNAL_SERVER_ERROR,
    });
  }
};

const getRecentlyViewed = async (req, res) => {
  try {
    const user = await User.findById(req.user).populate({
      path: "recentlyViewed",
      options: {
        limit: 4, // Limit the number of documents to 4
      },
    });

    if (!user) {
      return res.status(404).json({
        message: error.USER_NOT_FOUND,
      });
    }

    const responseData = {
      data: user.recentlyViewed ? user.recentlyViewed : [],
    };

    res.status(200).json(responseData);
  } catch (err) {
    res.status(500).json({
      message: error.INTERNAL_SERVER_ERROR,
    });
  }
};

const recentlyViewed = async (req, res) => {
  const { productId } = req.body;
  const userId = req?.user;
  try {
    const user = await User.findById(userId);
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    if (!user.recentlyViewed.includes(productId)) {
      user.recentlyViewed.push(productId);
      await user.save();
    }

    res.status(200).json({ message: "Product added to recently viewed", user });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Internal server error" });
  }
};



const addNote =async (req,res) =>{

  const {userId , note, noteId} = req.body; 

  try {
    const user = await User.findById(userId);

    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }
      user.notes.push(note);
      await user.save();
      return res.status(201).json(user.notes);

  } catch (error) {
    console.error(error);
    return res.status(500).json({ error: 'Internal Server Error' });
  }
}

const editNote =async (req,res) =>{

  const {userId , note, noteId} = req.body; 

  try {
    const user = await User.findById(userId);

    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }
    if (!noteId) {
      return res.status(404).json({ error: 'Note Id not present !' });
    }

      const noteIndex = user.notes.findIndex((note) => note._id == noteId);
  
      if (noteIndex === -1) {
        return res.status(404).json({ error: 'Note not found' });
      }
  
      user.notes[noteIndex] = note;
      await user.save();
      return res.status(201).json( {message :'Note Updated'});

  } catch (error) {
    console.error(error);
    return res.status(500).json({ error: 'Internal Server Error' });
  }
}


const deleteNote = async(req,res)=>{
  const {userId , noteId} = req.body; 

  try {
    const user = await User.findById(userId);

    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }

    const noteIndex = user.notes.findIndex((note) => note._id == noteId);

    if (noteIndex === -1) {
      return res.status(404).json({ error: 'Note not found' });
    }

    user.notes.splice(noteIndex, 1);

    await user.save();

    return res.status(200).json({message: "Note Deleted Successfully !"});

  } catch (error) {
    console.error(error);
    return res.status(500).json({ error: 'Internal Server Error' });
  }
}

export {
  updateUserProfile,
  updateUser,
  getUserFavorites,
  toggleFavorite,
  recentlyViewed,
  getRecentlyViewed,
  addNote,
  deleteNote,
  editNote

};
