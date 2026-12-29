const express = require("express");
const Course = require("../models/Course");

const router = express.Router();

// Create Course
router.post("/", async (req, res) => {
    const course = await Course.create(req.body);
    res.status(201).json(course);
});

// Get All Courses
router.get("/", async (req, res) => {
    const courses = await Course.find();
    res.json(courses);
});

// Get Course by ID
router.get("/:id", async (req, res) => {
    const course = await Course.findById(req.params.id);
    res.json(course);
});

// Update Course
router.put("/:id", async (req, res) => {
    const course = await Course.findByIdAndUpdate(
        req.params.id,
        req.body,
        { new: true }
    );
    res.json(course);
});

// Delete Course
router.delete("/:id", async (req, res) => {
    await Course.findByIdAndDelete(req.params.id);
    res.json({ message: "Course deleted" });
});

module.exports = router;