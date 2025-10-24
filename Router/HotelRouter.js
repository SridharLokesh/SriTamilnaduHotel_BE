import express from "express";
import { adminSignup, adminLogin } from "../Controller/AdminController.js";
import { userSignup, userLogin } from "../Controller/UserController.js";
import { createReview, getReviews, getReviewById, updateReview, deleteReview } from "../Controller/ReviewController.js";

const router = express.Router();

// ===== Admin Routes =====
router.post("/admin/signup", adminSignup);
router.post("/admin/login", adminLogin);

// Admin-only routes
// You can add admin-specific routes later when you implement middleware

// ===== User Routes =====
router.post("/users/signup", userSignup);
router.post("/users/login", userLogin);

// ===== Review Routes =====
// Create review (for now, open to everyone)
router.post("/reviews", createReview);

// Get all reviews (public)
router.get("/reviews", getReviews);

// Get review by ID (public)
router.get("/reviews/:id", getReviewById);

// Update review (currently open to everyone)
router.put("/reviews/:id", updateReview);

// Delete review (currently open to everyone)
router.delete("/reviews/:id", deleteReview);

export default router;
