/**
 * Consolidated API Routes
 * -----------------------
 * This file defines all the endpoint groups (Auth, User, Listing) for the application.
 * It imports controllers and organizes them into prefixable routers.
 */
import express from "express";

// Auth controllers
import { signup, signin, google, signOut } from "../controllers/auth.controller.js";
// User controllers
import { updateUser, deleteUser, getUserListings, getUser, getUsers } from "../controllers/user.controller.js";
// Listing controllers
import { createListing, deleteListing, updateListing, getListing, getListings } from "../controllers/listing.controller.js";
// Middleware
import { verifyToken, verifyAdmin } from "./middleware.js";

// ── Auth Routes ──────────────────────────────
const authRouter = express.Router();
authRouter.post("/signup", signup);
authRouter.post("/signin", signin);
authRouter.post("/google", google);
authRouter.get("/signout", signOut);

// ── User Routes ──────────────────────────────
const userRouter = express.Router();
userRouter.post("/update/:id", verifyToken, updateUser);
userRouter.delete("/delete/:id", verifyToken, deleteUser);
userRouter.get("/listings/:id", verifyToken, getUserListings);
userRouter.get("/all", verifyAdmin, getUsers);
userRouter.get("/:id", verifyToken, getUser);

// ── Listing Routes ───────────────────────────
const listingRouter = express.Router();
listingRouter.post("/create", verifyToken, createListing);
listingRouter.delete("/delete/:id", verifyToken, deleteListing);
listingRouter.post("/update/:id", verifyToken, updateListing);
listingRouter.get("/get/:id", getListing);
listingRouter.get("/get", getListings);

export { authRouter, userRouter, listingRouter };
