const express = require("express");
const { protect, adminOnly } = require("../middlewares/authMiddleware");
const { getUsers, getUserById, updateUserProfile, updateUserPassword, updateUserProfileImage, deleteUser } = require("../controllers/userController");

const router = express.Router();

// User Management Routes
router.get("/", protect, adminOnly, getUsers); // Get all users (admin only)
router.get("/:id", protect, getUserById); // get a specific user
router.put("/update-info", protect, updateUserProfile) // update user (both user and admin)
router.put("/update-password", protect, updateUserPassword); // update password (both user and admin)
router.put("/update-profile-pic", protect, updateUserProfileImage); // update profile-pic (both user and admin)
router.delete("/delete", protect, adminOnly, deleteUser); // Delete user (admin only)


module.exports = router;  