// routes/courseRoutes.js

const express = require("express");
const router = express.Router();
const courseController = require("../controllers/courseController");
const logExecutionTime = require("../middleware/logExecutionTime");
const { requireAuth, requireRole } = require("../middleware/authMiddleware");

// Public — anyone can view the course list
router.get("/courses", courseController.list);

// Protected — only admins can access the create form or submit it
router.get("/courses/create", requireAuth, requireRole("admin"), courseController.showCourseForm);
router.post("/courses/create", requireAuth, requireRole("admin"), courseController.createCourse);

// Must stay last so "create" is not matched as an :id
router.get("/courses/:id", courseController.details);

module.exports = router;