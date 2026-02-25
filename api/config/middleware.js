/**
 * Global Middlewares and Helpers
 * ------------------------------
 * Contains the centralized error handler and JWT authentication verifyToken logic.
 */
import jwt from "jsonwebtoken";
import User from "../models/user.model.js";

// Error helper
export const errorHandler = (statusCode, message) => {
    const error = new Error();
    error.statusCode = statusCode;
    error.message = message;
    return error;
};

// Verify logged-in user
export const verifyToken = (req, res, next) => {
    const token = req.cookies.access_token;
    if (!token) return next(errorHandler(401, "Unauthorized"));

    jwt.verify(token, process.env.JWT_SECRET || "mysecretkey123", (err, user) => {
        if (err) return next(errorHandler(403, "Forbidden"));
        req.user = user;
        next();
    });
};

// Verify admin user
export const verifyAdmin = async (req, res, next) => {
    const token = req.cookies.access_token;
    if (!token) return next(errorHandler(401, "Unauthorized"));

    jwt.verify(token, process.env.JWT_SECRET || "mysecretkey123", async (err, user) => {
        if (err) return next(errorHandler(403, "Forbidden"));
        try {
            const dbUser = await User.findById(user.id);
            if (!dbUser || !dbUser.isAdmin) {
                return next(errorHandler(403, "Forbidden: Administrators Only"));
            }
            req.user = user;
            req.user.isAdmin = true;
            next();
        } catch (dbErr) {
            next(dbErr);
        }
    });
};
