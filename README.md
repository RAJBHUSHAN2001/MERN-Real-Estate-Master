# 🏠 Premium Real Estate Platform (MERN)

A high end real estate application built with the MERN stack featuring authentication, admin dashboard, image uploads, and a modern UI optimized for zero setup local development.

🔗 Live Demo: Coming soon  
💻 Tech: MongoDB | Express | React | Node  

---

## 🚀 Key Features

• Zero setup mode using mongodb memory server. No external DB required  
• Modular architecture with clean separation of concerns  
• Local image uploads supporting multiple property images  
• Premium Indian context with INR formatting  
• Admin dashboard to manage users and property listings  
• Modern UI built with Tailwind CSS with glassmorphism and smooth transitions  
• Authentication with JWT  
• Full CRUD property management  

---

## ⚙️ Tech Stack

Frontend: React, Vite, Tailwind CSS, Redux Toolkit  
Backend: Node.js, Express  
Database: MongoDB / mongodb memory server  
Auth: JWT  
Uploads: Local storage  

---

## 📁 Project Structure

```text
MERN-Real-Estate-Master/
├── api/                    # Backend (Node/Express)
│   ├── index.js            # Server entry point (clean & modular)
│   ├── config/             # Consolidated routes, middleware, seed, and upload logic
│   ├── controllers/        # Business logic for Auth, Listings, and Users
│   ├── models/             # Mongoose schemas (User, Listing)
│   └── uploads/            # Local directory for property image storage
└── client/                 # Frontend (React/Vite)
    └── src/
        ├── pages/          # Organized into auth/, listings/, and core pages
        ├── components/     # Reusable UI components (Header, ListingItem, etc.)
        ├── redux/          # Global state management with Redux Toolkit
        └── assets/         # Global styles and static assets
```

## 🛠️ Installation & Running

1. **Install Dependencies**:
   Run this in the root directory to install both backend and frontend packages:
   ```bash
   npm install
   ```

2. **Environment Configuration**:
   Create a `.env` file in the root directory. You only need a `JWT_SECRET` for the app to function locally:
   ```env
   JWT_SECRET=your_secure_random_key_here
   PORT=3005
   # MONGO=your_mongodb_uri (Keep blank to use Zero-Setup Mode)
   ```

3. **Run for Development**:
   Use the concurrent startup command:
   ```bash
   npm run dev:all
   ```
   This will start the Backend (API) and the Frontend (Vite) simultaneously.

## 🔐 Default Credentials (Auto-Seeded)

The application automatically seeds the following accounts when running in Zero-Setup mode:
*   **Admin Access**: `admin@gmail.com` / `admin123`
*   **Demo User**: `demo@example.com` / `password123`

---
### 📝 Development Notes
- **Database Persistence**: In Zero-Setup mode, data is stored in memory. It will reset whenever you restart the server.
- **Image Persistence**: Uploaded images are saved to `api/uploads`. These persist across server restarts unless manually deleted.
- **Styling**: Uses Tailwind CSS. The primary theme color has been customized to Red for a premium feel.

Built with ❤️ for a modern real estate experience.
