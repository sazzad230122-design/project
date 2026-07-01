const User = require("../models/User");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

// List of all valid roles allowed in the system (lowercase)
const validRoles = [
  "admin",
  "imam",
  "member",
  "moyajjjem",
  "khadem",
  "president",
  "cashier/treasurer",
  "committee member",
];

// ======================
// GET ALL USERS
// ======================
const getUsers = async (req, res) => {
  try {
    const users = await User.find().select("-password");
    res.status(200).json({ success: true, data: users });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: "Server Error" });
  }
};

// ======================
// CREATE NEW USER
// ======================
const createUser = async (req, res) => {
  try {
    const { name, email, password, role } = req.body;
    if (!name || !email || !password) {
      return res.status(400).json({ success: false, message: "All fields are required" });
    }
    const exist = await User.findOne({ email });
    if (exist) {
      return res.status(400).json({ success: false, message: "Email already exists" });
    }
    const hashed = await bcrypt.hash(password, 10);
    
    // রোল ছোট হাতের করে ভ্যালিডেশন
    const normalizedRole = role ? role.toLowerCase() : "member";
    const userRole = validRoles.includes(normalizedRole) ? normalizedRole : "member";

    const user = await User.create({
      name,
      email,
      password: hashed,
      role: userRole,
    });

    res.status(201).json({
      success: true,
      data: { id: user._id, name: user.name, email: user.email, role: user.role },
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: "User creation failed" });
  }
};

// ======================
// LOGIN USER
// ======================
const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    if (!user) return res.status(404).json({ message: "User not found" });

    const match = await bcrypt.compare(password, user.password);
    if (!match) return res.status(401).json({ message: "Invalid password" });

    const token = jwt.sign(
      { id: user._id, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: "7d" }
    );
    res.status(200).json({ 
      success: true, 
      token, 
      user: { id: user._id, name: user.name, email: user.email, role: user.role } 
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Login failed" });
  }
};

// ======================
// GET CURRENT PROFILE
// ======================
const getProfile = (req, res) => {
  res.json({ success: true, user: req.user });
};

// ======================
// GET USER BY ID
// ======================
const getUserById = async (req, res) => {
  try {
    const user = await User.findById(req.params.id).select("-password");
    if (!user) return res.status(404).json({ message: "User not found" });
    res.json({ success: true, data: user });
  } catch (err) {
    res.status(500).json({ message: "Error fetching user" });
  }
};

// ======================
// UPDATE USER (FIXED VERSION)
// ======================
const updateUser = async (req, res) => {
  try {
    const { name, email, role } = req.body;
    const user = await User.findById(req.params.id);

    if (!user) return res.status(404).json({ success: false, message: "User not found" });

    user.name = name || user.name;
    user.email = email || user.email;
    
    // এখানে ফ্রন্টএন্ড থেকে আসা রোলকে লোয়ারকেস করা হয়েছে যাতে মিল থাকে
    if (role) {
      const normalizedRole = role.toLowerCase();
      if (validRoles.includes(normalizedRole)) {
        user.role = normalizedRole;
      } else {
        return res.status(400).json({ success: false, message: "Invalid role provided" });
      }
    }

    const updatedUser = await user.save();
    res.status(200).json({ success: true, data: updatedUser });
  } catch (err) {
    console.error("Update Error:", err);
    res.status(500).json({ success: false, message: "Update failed" });
  }
};

// ======================
// DELETE USER
// ======================
const deleteUser = async (req, res) => {
  try {
    await User.findByIdAndDelete(req.params.id);
    res.json({ success: true, message: "User deleted successfully" });
  } catch (err) {
    res.status(500).json({ message: "Delete failed" });
  }
};

module.exports = {
  getUsers,
  createUser,
  loginUser,
  getProfile,
  getUserById,
  updateUser,
  deleteUser,
};