const express = require("express");
const router = express.Router();

const Contact = require("../models/contact");

// ================================
// Send Contact Message
// POST /api/contact
// ================================
router.post("/", async (req, res) => {
  try {
    const { name, email, message } = req.body;

    // Check if all fields are provided
    if (!name || !email || !message) {
      return res.status(400).json({
        success: false,
        message: "Please fill all fields",
      });
    }

    // Save to MongoDB
    const newMessage = await Contact.create({
      name,
      email,
      message,
    });

    res.status(201).json({
      success: true,
      message: "Message sent successfully",
      data: newMessage,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Server Error",
      error: error.message,
    });
  }
});

// ================================
// Get All Contact Messages (Optional)
// GET /api/contact
// ================================
router.get("/", async (req, res) => {
  try {
    const contacts = await Contact.find().sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: contacts.length,
      data: contacts,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Server Error",
      error: error.message,
    });
  }
});

module.exports = router;