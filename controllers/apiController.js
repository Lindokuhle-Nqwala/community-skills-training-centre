// controllers/apiController.js

const courseRepository = require("../repositories/CourseRepository");
const Course = require("../models/Course");
const countryService = require("../services/countryService");

// ── Helpers ───────────────────────────────────────────────────
function validateCourseInput(body) {
    const { name, fee, description } = body;
    const errors = [];
    if (!name || name.trim() === "")               errors.push("Course name is required");
    if (!fee || isNaN(fee) || fee <= 0)            errors.push("Fee must be a valid number greater than 0");
    if (!description || description.trim() === "") errors.push("Description is required");
    return errors;
}

// ============================================================
// GET /api/courses
// ============================================================
exports.getAllCourses = async (req, res) => {
    console.log("[API] GET /api/courses");
    try {
        const courses = await courseRepository.getAll();
        res.json({ success: true, count: courses.length, data: courses });
    } catch (error) {
        console.error("[API] getAllCourses failed:", error.message);
        res.status(500).json({ success: false, message: "Failed to retrieve courses." });
    }
};

// ============================================================
// GET /api/courses/:id
// ============================================================
exports.getCourseById = async (req, res) => {
    const id = req.params.id;
    console.log(`[API] GET /api/courses/${id}`);
    if (isNaN(id)) {
        return res.status(400).json({ success: false, message: "Invalid course ID." });
    }
    try {
        const course = await Course.findByPk(id, {
            attributes: ["id", "name", "fee", "description"]
        });
        if (!course) {
            return res.status(404).json({ success: false, message: `No course found with ID ${id}.` });
        }
        res.json({ success: true, data: course });
    } catch (error) {
        console.error("[API] getCourseById failed:", error.message);
        res.status(500).json({ success: false, message: "Failed to retrieve course." });
    }
};

// ============================================================
// POST /api/courses
// ============================================================
exports.createCourse = async (req, res) => {
    console.log("[API] POST /api/courses");
    const errors = validateCourseInput(req.body);
    if (errors.length > 0) {
        return res.status(422).json({ success: false, errors });
    }
    try {
        const course = await courseRepository.create({
            name: req.body.name.trim(),
            fee: parseFloat(req.body.fee),
            description: req.body.description.trim()
        });
        console.log(`[API] Course created: id=${course.id}`);
        res.status(201).json({ success: true, data: course });
    } catch (error) {
        console.error("[API] createCourse failed:", error.message);
        res.status(500).json({ success: false, message: "Failed to create course." });
    }
};

// ============================================================
// PUT /api/courses/:id
// ============================================================
exports.updateCourse = async (req, res) => {
    const id = req.params.id;
    console.log(`[API] PUT /api/courses/${id}`);
    if (isNaN(id)) {
        return res.status(400).json({ success: false, message: "Invalid course ID." });
    }
    const errors = validateCourseInput(req.body);
    if (errors.length > 0) {
        return res.status(422).json({ success: false, errors });
    }
    try {
        const course = await Course.findByPk(id);
        if (!course) {
            return res.status(404).json({ success: false, message: `No course found with ID ${id}.` });
        }
        await course.update({
            name: req.body.name.trim(),
            fee: parseFloat(req.body.fee),
            description: req.body.description.trim()
        });
        courseRepository.clearCache();
        console.log(`[API] Course updated: id=${id}`);
        res.json({ success: true, data: course });
    } catch (error) {
        console.error("[API] updateCourse failed:", error.message);
        res.status(500).json({ success: false, message: "Failed to update course." });
    }
};

// ============================================================
// DELETE /api/courses/:id
// ============================================================
exports.deleteCourse = async (req, res) => {
    const id = req.params.id;
    console.log(`[API] DELETE /api/courses/${id}`);
    if (isNaN(id)) {
        return res.status(400).json({ success: false, message: "Invalid course ID." });
    }
    try {
        const course = await Course.findByPk(id);
        if (!course) {
            return res.status(404).json({ success: false, message: `No course found with ID ${id}.` });
        }
        const name = course.name;
        await course.destroy();
        courseRepository.clearCache();
        console.log(`[API] Course deleted: id=${id}, name='${name}'`);
        res.json({ success: true, message: `Course "${name}" was deleted.` });
    } catch (error) {
        console.error("[API] deleteCourse failed:", error.message);
        res.status(500).json({ success: false, message: "Failed to delete course." });
    }
};

// ============================================================
// GET /api/stats
// ============================================================
exports.getStats = async (req, res) => {
    console.log("[API] GET /api/stats");
    try {
        const courses = await courseRepository.getAll();
        const totalCourses = courses.length;
        const totalFees = courses.reduce((sum, c) => sum + parseFloat(c.fee), 0);
        const averageFee = totalCourses > 0 ? (totalFees / totalCourses).toFixed(2) : 0;
        res.json({
            success: true,
            data: { totalCourses, totalFees: totalFees.toFixed(2), averageFee }
        });
    } catch (error) {
        console.error("[API] getStats failed:", error.message);
        res.status(500).json({ success: false, message: "Failed to retrieve stats." });
    }
};

// ============================================================
// GET /api/country/:name
// ============================================================
exports.getCountry = async (req, res) => {
    const name = req.params.name;
    console.log(`[API] GET /api/country/${name}`);
    if (!name || name.trim() === "") {
        return res.status(400).json({ success: false, message: "Country name is required." });
    }
    const result = await countryService.getCountryByName(name);
    if (!result.success) {
        return res.status(502).json(result);
    }
    res.json(result);
};