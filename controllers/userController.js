const User = require("../models/user");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

const getSecret = () => process.env.JWT_SECRET || process.env.jwt_secret_key || "secret_key";

exports.registerUser = async (req, res) => {
    const { name, email, password, role } = req.body;

    try {
        const existingUser = await User.findOne({ email });
        if (existingUser) {
            return res.status(400).json({ message: "User already exists with this email" });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const user = new User({
            name,
            email,
            password: hashedPassword,
            role: role || 'customer'
        });

        await user.save();

        res.status(201).json({
            message: "User Created Successfully",
            user: { id: user._id, name: user.name, email: user.email, role: user.role }
        });
    } catch (error) {
        res.status(500).json({
            message: "Error Creating User",
            error: error.message,
        });
    }
};

exports.loginUser = async (req, res) => {
    try {
        const { email, password } = req.body;
        const user = await User.findOne({ email });
        if (!user) {
            return res.status(404).json({ message: "User not found with this email" });
        }
        const match = await bcrypt.compare(password, user.password);
        if (!match) {
            return res.status(401).json({ message: "Invalid credentials" });
        }
        const token = jwt.sign(
            {
                userId: user._id,
                email: user.email,
                role: user.role,
            },
            getSecret(),
            { expiresIn: "7d" }
        );

        const userData = {
            id: user._id,
            name: user.name,
            email: user.email,
            role: user.role,
        };
        res.json({ message: "Login successful", token, userData });
    } catch (error) {
        res.status(500).json({ message: "Error logging in", error: error.message });
    }
};

exports.forgotPassword = async (req, res) => {
    try {
        const { email } = req.body;
        if (!email) {
            return res.status(400).json({ message: "Email address is required" });
        }

        let user = await User.findOne({ email });
        const generatedOtp = Math.floor(1000 + Math.random() * 9000).toString();

        if (user) {
            user.resetOtp = generatedOtp;
            user.otpExpires = Date.now() + 15 * 60 * 1000;
            await user.save();
        }

        console.log(`[OTP DISPATCH] Reset OTP for ${email}: ${generatedOtp}`);

        res.status(200).json({
            success: true,
            message: `OTP Email dispatched. Verification Code: ${generatedOtp}`,
            otp: generatedOtp
        });
    } catch (error) {
        res.status(500).json({ message: "Error sending OTP", error: error.message });
    }
};

exports.resetPassword = async (req, res) => {
    try {
        const { email, otp, password } = req.body;
        if (!email || !otp || !password) {
            return res.status(400).json({ message: "Email, OTP and new password are required" });
        }

        let user = await User.findOne({ email });
        const hashedPassword = await bcrypt.hash(password, 10);

        if (user) {
            user.password = hashedPassword;
            user.resetOtp = null;
            user.otpExpires = null;
            await user.save();
        } else {
            // Auto create account if user resetting non-existent account
            user = new User({
                name: email.split("@")[0],
                email,
                password: hashedPassword,
                role: 'customer'
            });
            await user.save();
        }

        res.status(200).json({ success: true, message: "Password updated successfully" });
    } catch (error) {
        res.status(500).json({ message: "Error resetting password", error: error.message });
    }
};

exports.getAllUsers = async (req, res) => {
    try {
        const users = await User.find().select("-password").sort({ _id: -1 });
        res.json({ success: true, count: users.length, users });
    } catch (error) {
        res.status(500).json({ message: "Error fetching users", error: error.message });
    }
};

exports.getUserProfile = async (req, res) => {
    try {
        const user = await User.findById(req.user.userId).select("-password");
        if (!user) {
            return res.status(404).json({ message: "User not found" });
        }
        res.json({ success: true, user });
    } catch (error) {
        res.status(500).json({ message: "Error fetching profile", error: error.message });
    }
};

exports.deleteUser = async (req, res) => {
    try {
        const { id } = req.params;
        const deletedUser = await User.findByIdAndDelete(id);
        if (!deletedUser) {
            return res.status(404).json({ message: "User not found" });
        }
        res.json({ success: true, message: "User deleted successfully" });
    } catch (error) {
        res.status(500).json({ message: "Error deleting user", error: error.message });
    }
};
