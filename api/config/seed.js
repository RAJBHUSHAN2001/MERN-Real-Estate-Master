/**
 * Database Seeding Logic
 * ----------------------
 * Provides hardcoded dummy data for Indian properties and demo/admin users.
 * Automatically populates the in-memory database on first run if no MONGO URI is provided.
 */
import User from "../models/user.model.js";
import Listing from "../models/listing.model.js";
import bcryptjs from "bcryptjs";

const seedDatabase = async () => {
    const userCount = await User.countDocuments();
    if (userCount > 0) return; // Already seeded

    console.log("Seeding database with dummy data...");

    // Demo user
    const demoUser = new User({
        username: "demo_user",
        email: "demo@example.com",
        password: bcryptjs.hashSync("password123", 10),
    });
    await demoUser.save();

    // Admin user
    const adminUser = new User({
        username: "admin_user",
        email: "admin@gmail.com",
        password: bcryptjs.hashSync("admin123", 10),
        isAdmin: true,
    });
    await adminUser.save();

    // Indian property listings
    await Listing.insertMany([
        {
            name: "Luxury Sea-view Apartment in Bandra",
            description: "Fully furnished 3BHK with panoramic Arabian Sea views, modern amenities, and 24/7 security.",
            address: "Carter Road, Bandra West, Mumbai, Maharashtra 400050",
            regularPrice: 150000, discountPrice: 140000,
            bathrooms: 3, bedrooms: 3,
            furnished: true, parking: true, type: "rent", offer: true,
            imageUrls: [
                "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=1920&q=90",
                "https://images.unsplash.com/photo-1502672260266-1c1de2d9d0cb?w=1920&q=90",
            ],
            userRef: demoUser._id,
        },
        {
            name: "Spacious IT Corridor Villa in Koramangala",
            description: "Independent premium villa near tech parks with private garden and power backup.",
            address: "1st Block Koramangala, Bengaluru, Karnataka 560034",
            regularPrice: 85000000, discountPrice: 85000000,
            bathrooms: 4, bedrooms: 4,
            furnished: false, parking: true, type: "sale", offer: false,
            imageUrls: ["https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1920&q=90"],
            userRef: demoUser._id,
        },
        {
            name: "Cozy 2BHK Flat in Jubilee Hills",
            description: "Affordable 2-bedroom apartment with metro access and covered parking.",
            address: "Road No 36, Jubilee Hills, Hyderabad, Telangana 500033",
            regularPrice: 35000, discountPrice: 35000,
            bathrooms: 2, bedrooms: 2,
            furnished: true, parking: true, type: "rent", offer: false,
            imageUrls: ["https://images.unsplash.com/photo-1560448205-4d9b3e6bb6db?w=1920&q=90"],
            userRef: demoUser._id,
        },
        {
            name: "Modern Family Home in DLF Phase 3",
            description: "Renovated property in Gurugram with smart-home tech, near Cyber Hub.",
            address: "DLF Phase 3, Sector 24, Gurugram, Haryana 122002",
            regularPrice: 42000000, discountPrice: 40000000,
            bathrooms: 3, bedrooms: 3,
            furnished: true, parking: true, type: "sale", offer: true,
            imageUrls: ["https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1920&q=90"],
            userRef: demoUser._id,
        },
        {
            name: "Premium Studio near Connaught Place",
            description: "Sleek serviced studio in Central Delhi, walking distance from Rajiv Chowk Metro.",
            address: "Kasturba Gandhi Marg, Connaught Place, New Delhi 110001",
            regularPrice: 45000, discountPrice: 42000,
            bathrooms: 1, bedrooms: 1,
            furnished: true, parking: false, type: "rent", offer: true,
            imageUrls: ["https://images.unsplash.com/photo-1536376072261-38c75010e6c9?w=1920&q=90"],
            userRef: demoUser._id,
        },
    ]);

    console.log("Database seeded with 2 users and 5 listings!");
};

export default seedDatabase;
