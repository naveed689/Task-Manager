const mongoose = require("mongoose");
const Task = require("../models/Task");
const User = require("../models/User");
const bcrypt = require("bcryptjs");

// @desc    get all users (admin only)
// route    GET /api/users/
// @access  Private (admin)
const getUsers = async (req, res) => {
    try{
        const users = await User.find({ role: "member" }).select("-password");

        // Add task counts to each user
        const userWithTaskCounts = await Promise.all(
            users.map( async (user) => {
                const PendingTasks = await Task.countDocuments({
                    assignedTo: { $in: [user._id] },
                    status: "Pending",
                });
                const InProgressTasks = await Task.countDocuments({
                    assignedTo: { $in: [user._id] },
                    status: "In Progress", 
                });
                const CompletedTasks = await Task.countDocuments({
                    assignedTo: { $in: [user._id] },
                    status: "Completed",
                });

                return{
                    ...user._doc, // including all existing user data
                    PendingTasks,
                    InProgressTasks,
                    CompletedTasks,
                };
            })
        );
        res.status(200).json(userWithTaskCounts);
        
    } catch (error){
        res.status(500).json({ message: "Server error", error: error.message });
    }
};

// @desc    get user by id
// route    GET /api/users/:id
// @access  Private (admin)
const getUserById = async (req, res) => {
    try{
        const user = await User.findById(req.params.id).select("-passowrd");
        if(!user){
            return res.status(404).json({ message: "User not found" });
        }

        res.json(user);
    } catch (error){
        res.status(500).json({ message: "Server error", error: error.message });
    }
};

// @desc    Update user profile
// @route   PUT /api/user/info
// @access  Private (admin and user)(requires JWT)
const updateUserProfile = async (req, res) => {
    try {
        const user = req.user;
        if (!user) {
            return res.status(404).json({ message: "User not found" });
        }

        user.name = req.body.name || user.name;

        if (req.body.email && req.body.email !== user.email) {
            const existingUser = await User.findOne({ email: req.body.email });
            if (existingUser && existingUser._id.toString() !== user._id.toString()) {
                return res.status(400).json({ message: "Email already in use" });
            }
            user.email = req.body.email;
        }

        const updatedUser = await user.save();
        res.json({
            _id: updatedUser._id,
            name: updatedUser.name,
            email: updatedUser.email,
            role: updatedUser.role,
        });
    } catch (error) {
        res.status(500).json({ message: "Server error", error: error.message });
    }
};

// @desc    Update user password
// @route   PUT /api/user/password
// @access  Private (admin and user)(requires JWT)
const updateUserPassword = async (req, res) => {
    try {
        const { password } = req.body;
        if (!password) {
            return res.status(400).json({ message: "Password is required" });
        }

        const user = req.user;
        if (!user) {
            return res.status(404).json({ message: "User not found" });
        }

        const salt = await bcrypt.genSalt(10);
        user.password = await bcrypt.hash(password, salt);

        await user.save();

        res.json({ message: "Password updated successfully" });
    } catch (error) {
        res.status(500).json({ message: "Server error", error: error.message });
    }
};

// @desc    Update user profile pic
// @route   PUT /api/user/profile-pic
// @access  Private (admin and user)(requires JWT)
const updateUserProfileImage = async (req, res) => {
    try {
        const { profileImageUrl } = req.body;
        if (!profileImageUrl) {
            return res.status(400).json({ message: "Profile picture URL is required" });
        }

        const user = req.user;
        if (!user) {
            return res.status(404).json({ message: "User not found" });
        }

        user.profileImageUrl = profileImageUrl;

        const updatedUser = await user.save();
        res.json({
            message: "Profile picture updated successfully",
            profileImageUrl: updatedUser.profileImageUrl,
        });
    } catch (error) {
        res.status(500).json({ message: "Server error", error: error.message });
    }
};

// @desc    delete a user (admin only)
// route    DELETE /api/users/:id/delete
// @access  Private (admin)
const deleteUser = async (req, res) => {
    try {
        const user = await User.findById(req.params.id);

        if(!user){
            res.status(404).json({ message: "User not found"});
            return;
        }

        const userId = user._id;

        // remove user that is involved in Tasks
        await Task.updateMany( 
            { assignedTo: mongoose.Types.ObjectId(userId) },
            { $pull: { assignedTo: mongoose.Types.ObjectId(userId) } }
        );

        await user.deleteOne();
        res.status(200).json({ message: "User deleted successfully" });
    } catch (error) {
        res.status(500).json({ message: "Server error", error: error.message });
    }
};

module.exports = { getUsers, getUserById, deleteUser, updateUserProfile, updateUserPassword, updateUserProfileImage };
