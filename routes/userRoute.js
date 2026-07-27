const express = require("express");
const userRouter = express.Router();

const {
    registerUser,
    loginUser,
    forgotPassword,
    resetPassword,
    getAllUsers,
    getUserProfile,
    deleteUser
} = require("../Controllers/userController");
const auth = require('../middleware/auth');

userRouter.post("/register", registerUser);
userRouter.post("/login", loginUser);
userRouter.post("/forgot-password", forgotPassword);
userRouter.post("/reset-password", resetPassword);
userRouter.get("/all-users", auth, getAllUsers);
userRouter.get("/profile", auth, getUserProfile);
userRouter.delete("/delete/:id", auth, deleteUser);

userRouter.get('/check-token', auth, (req, res) => {
    res.status(200).json({ message: "Token is valid", user: req.user });
});

module.exports = userRouter;