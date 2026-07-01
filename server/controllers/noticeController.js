const Notice = require("../models/Notice");

/* ================= GET ALL NOTICES ================= */
const getNotices = async (req, res) => {
  try {
    const notices = await Notice.find().sort({ createdAt: -1 });

    res.json({
      success: true,
      data: notices,
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
};

/* ================= CREATE NOTICE ================= */
const createNotice = async (req, res) => {
  try {
    const { title, content } = req.body;

    if (!title || !content) {
      return res.status(400).json({
        success: false,
        message: "Title and content required",
      });
    }

    const notice = await Notice.create({ title, content });

    // Live Notification
    const io = req.app.get("io");
    if (io) {
      io.emit("new-notice", notice); // নতুন নোটিশের জন্য
      io.emit("notification", {      // জেনারেল নোটিফিকেশন অ্যালার্ট
        title: "New Notice 📢",
        message: title,
      });
    }

    res.status(201).json({
      success: true,
      data: notice,
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
};

/* ================= DELETE NOTICE ================= */
const deleteNotice = async (req, res) => {
  try {
    const deleted = await Notice.findByIdAndDelete(req.params.id);

    if (!deleted) {
      return res.status(404).json({
        success: false,
        message: "Notice not found",
      });
    }

    // Live Update
    const io = req.app.get("io");
    if (io) {
      io.emit("delete-notice", req.params.id); // ডিলিট আইডি পাঠালাম যেন লিস্ট থেকে রিমুভ হয়
    }

    res.json({
      success: true,
      message: "Notice deleted",
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
};

module.exports = {
  getNotices,
  createNotice,
  deleteNotice,
};