/**
 * Auth Controller
 * ---------------
 * Manages user registration, login, and session termination.
 * Uses Bcrypt for password hashing and JWT for session tokens.
 */
import User from "../models/user.model.js";
import bcryptjs from "bcryptjs";
import { errorHandler } from "../config/middleware.js";
import jwt from "jsonwebtoken";

/**
 * Handles account creation.
 * Hashes passwords before saving to the database.
 */
export const signup = async (req, res, next) => {
  const { username, email, password } = req.body;
  const hashedPassword = bcryptjs.hashSync(password, 10);
  const newUser = new User({ username, email, password: hashedPassword });
  try {
    await newUser.save();
    res.status(201).json("User Created Successfully!");
  } catch (error) {
    next(error);
  }
};

/**
 * Authenticates users using email and password.
 * Generates a JWT 'access_token' cookie upon successful login.
 */
export const signin = async (req, res, next) => {
  console.log("LOGIN ATTEMPT RECEIVED:", req.body);
  const { email, password } = req.body;
  try {
    const validUser = await User.findOne({ email });
    console.log("VALID USER FOUND:", validUser ? "Yes" : "No");
    if (!validUser) return next(errorHandler(404, "User Not Found!"));

    const validPassword = bcryptjs.compareSync(password, validUser.password);
    console.log("PASSWORD VALID:", validPassword ? "Yes" : "No");
    if (!validPassword) return next(errorHandler(401, "Wrong credentials!"));

    const token = jwt.sign({ id: validUser._id }, process.env.JWT_SECRET || 'mysecretkey123');
    const { password: pass, ...rest } = validUser._doc;

    console.log("SENDING SUCCESS RESPONSE");
    res
      .cookie("access_token", token, { httpOnly: true })
      .status(200)
      .json(rest);
  } catch (error) {
    console.error("SIGNIN ERROR ENCOUNTERED:", error);
    next(error);
  }
};

/**
 * Handles Google OAuth identity payloads.
 * If user exists, generates token. If not, creates a new random account.
 */
export const google = async (req, res, next) => {
  try {
    const user = await User.findOne({ email: req.body.email });
    if (user) {
      const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET);
      const { password: pass, ...rest } = user._doc;
      res
        .cookie("access_token", token, { httpOnly: true })
        .status(200)
        .json(rest);
    } else {
      const generatedPassword =
        Math.random().toString(36).slice(-8) +
        Math.random().toString(36).slice(-8);
      const hashedPassword = bcryptjs.hashSync(generatedPassword, 10);
      const newUser = new User({
        username:
          req.body.name.split(" ").join("").toLowerCase() +
          Math.random().toString(36).slice(-4),
        email: req.body.email,
        password: hashedPassword,
        avatar: req.body.photo,
      });
      await newUser.save();
      const token = jwt.sign({ id: newUser._id }, process.env.JWT_SECRET);
      const { password: pass, ...rest } = newUser._doc;
      res
        .cookie("access_token", token, { httpOnly: true })
        .status(200)
        .json(rest);
    }
  } catch (error) {
    next(error);
  }
};
/**
 * Clears the 'access_token' cookie to end the user session.
 */
export const signOut = async (req, res, next) => {
  try {
    res.clearCookie("access_token");
    res.status(200).json("User has been logged out!");
  } catch (error) {
    next(error);
  }
};
