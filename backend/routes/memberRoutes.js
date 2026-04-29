const express = require("express");
const router = express.Router();
const Member = require("../models/Member");

// GET /api/members - Fetch all members
router.get("/", async (req, res) => {
  try {
    const members = await Member.find().sort({ createdAt: -1 });
    res.json(members);
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
});

// GET /api/members/:id - Fetch a single member by ID
router.get("/:id", async (req, res) => {
  try {
    const member = await Member.findById(req.params.id);
    if (!member) {
      return res.status(404).json({ message: "Member not found" });
    }
    res.json(member);
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
});

// POST /api/members - Add a new member
router.post("/", async (req, res) => {
  try {
    const { name, role, email, image, registerNumber, contactNumber, skills } = req.body;

    // Basic validation
    if (!name || !role || !email) {
      return res
        .status(400)
        .json({ message: "Name, role, and email are required" });
    }

    const newMember = new Member({ name, role, email, image, registerNumber, contactNumber, skills });
    const savedMember = await newMember.save();
    res.status(201).json(savedMember);
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
});

// PUT /api/members/:id - Update an existing member
router.put("/:id", async (req, res) => {
  try {
    const { name, role, email, image, registerNumber, contactNumber, skills } = req.body;

    // Basic validation
    if (!name || !role || !email) {
      return res
        .status(400)
        .json({ message: "Name, role, and email are required" });
    }

    const updatedMember = await Member.findByIdAndUpdate(
      req.params.id,
      { name, role, email, image, registerNumber, contactNumber, skills },
      { new: true, runValidators: true }
    );

    if (!updatedMember) {
      return res.status(404).json({ message: "Member not found" });
    }
    
    res.json(updatedMember);
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
});

// DELETE /api/members/:id - Delete a member
router.delete("/:id", async (req, res) => {
  try {
    const deletedMember = await Member.findByIdAndDelete(req.params.id);
    if (!deletedMember) {
      return res.status(404).json({ message: "Member not found" });
    }
    res.json({ message: "Member deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
});

module.exports = router;
