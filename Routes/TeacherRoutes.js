const express = require("express");
const router = express.Router();
const Teacher = require("../Models/Teacher");

// ✅ Upload teachers using JSON array
router.post("/upload", async (req, res) => {
  try {
    const teachers = req.body;

    // Check if array
    if (!Array.isArray(teachers)) {
      return res.status(400).json({
        message: "Expected an array of teacher objects"
      });
    }

    // Insert into DB
    const inserted = await Teacher.insertMany(teachers, {
      ordered: false // continues even if one fails
    });

    res.status(201).json({
      message: "Teachers uploaded successfully",
      count: inserted.length
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({
      message: "Upload failed",
      error: error.message
    });
  }
});

module.exports = router;