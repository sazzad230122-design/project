const express = require("express");
const router = express.Router();

const {
  getUsers,
  createUser,
  loginUser,
  getProfile,
  getUserById,
  updateUser,
  deleteUser,
} = require("../controllers/userController");

const { protect, authorize } = require("../middleware/authMiddleware");

// ======================
// PUBLIC ROUTES
// ======================
router.post("/", createUser);
router.post("/login", loginUser);

// ======================
// PROTECTED ROUTES (Logged in users only)
// ======================
router.get("/", protect, getUsers);
router.get("/profile", protect, getProfile);
router.get("/:id", protect, getUserById);

// ======================
// ADMIN ONLY ROUTES
// ======================
// এখানে authorize("admin") নিশ্চিত করে যে শুধুমাত্র অ্যাডমিনরাই আপডেট বা ডিলিট করতে পারবে।
// যদি আপডেট কাজ না করে, তবে প্রথমে আপনার প্রোফাইলটি অ্যাডমিন কি না তা ডাটাবেস থেকে নিশ্চিত করুন।
router.put("/:id", protect, authorize("admin"), updateUser);
router.delete("/:id", protect, authorize("admin"), deleteUser);

router.get("/admin", protect, authorize("admin"), (req, res) => {
  res.json({
    success: true,
    message: "Welcome Admin 👑",
  });
});

module.exports = router;