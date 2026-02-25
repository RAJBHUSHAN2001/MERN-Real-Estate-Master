/**
 * Multer Configuration for Cloudinary Image Uploads
 * --------------------------------------------
 * Handles the storage logic for images uploaded through the create/update listing forms.
 * Saves files directly to Cloudinary instead of the local filesystem (needed for Vercel).
 */
import multer from "multer";
import { v2 as cloudinary } from "cloudinary";
import { CloudinaryStorage } from "multer-storage-cloudinary";
import dotenv from "dotenv";

dotenv.config();

// Configure Cloudinary with credentials from .env
cloudinary.config({
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
    api_key: process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_API_SECRET,
});

// Setup Cloudinary storage for Multer
const storage = new CloudinaryStorage({
    cloudinary: cloudinary,
    params: {
        folder: "mern-real-estate", // The folder name in your Cloudinary account
        allowed_formats: ["jpg", "png", "jpeg", "webp"],
    },
});

const upload = multer({ storage });

export { upload };
