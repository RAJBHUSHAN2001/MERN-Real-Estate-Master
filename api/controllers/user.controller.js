/**
 * User Controller
 * ---------------
 * Manages user profile updates, account deletion, and user-listing relationships.
 */
import bcryptjs from "bcryptjs";
import User from "../models/user.model.js";
import { errorHandler } from "../config/middleware.js";
import Listing from "../models/listing.model.js";

/**
 * Updates user profile information (email, username, avatar).
 * Re-hashes password if a new one is provided.
 */
export const updateUser = async (req, res, next) => {
  if (req.user.id !== req.params.id)
    return next(errorHandler(401, "You can only update your own account!"));
  try {
    if (req.body.password) {
      req.body.password = bcryptjs.hashSync(req.body.password, 10);
    }

    const updatedUser = await User.findByIdAndUpdate(
      req.params.id,
      {
        $set: {
          username: req.body.username,
          email: req.body.email,
          password: req.body.password,
          avatar: req.body.avatar,
        },
      },
      { new: true }
    );

    const { password, ...rest } = updatedUser._doc;

    res.status(200).json(rest);
  } catch (error) {
    next(error);
  }
};
/**
 * Deletes user account. Accessible by the account owner or an admin.
 */
export const deleteUser = async (req, res, next) => {
  if (req.user.id !== req.params.id && !req.user.isAdmin)
    return next(errorHandler(401, "You can only delete your own account!"));
  try {
    await User.findByIdAndDelete(req.params.id);
    if (req.user.id === req.params.id) {
      res.clearCookie("access_token");
    }
    res.status(200).json("User has been deleted!");
  } catch (error) {
    next(error);
  }
};

/**
 * Admin only: Returns a list of all registered users without passwords.
 */
export const getUsers = async (req, res, next) => {
  try {
    const users = await User.find();
    const usersWithoutPassword = users.map(user => {
      const { password, ...rest } = user._doc;
      return rest;
    });
    res.status(200).json(usersWithoutPassword);
  } catch (error) {
    next(error);
  }
};
/**
 * Fetches all property listings created by a specific user.
 */
export const getUserListings = async (req, res, next) => {
  if (req.user.id === req.params.id) {
    try {
      const listings = await Listing.find({ userRef: req.params.id });
      res.status(200).json(listings);
    } catch (error) {
      next(error);
    }
  } else {
    return next(errorHandler(401, "You can only view your own listings!"));
  }
};
/**
 * Fetches non-sensitive details for a single user by ID.
 */
export const getUser = async (req, res, next) => {
  try {
    const user = await User.findById(req.params.id);

    if (!user) return next(errorHandler(404, "User not found!"));

    const { password: pass, ...rest } = user._doc;

    res.status(200).json(rest);
  } catch (error) {
    next(error);
  }
};
