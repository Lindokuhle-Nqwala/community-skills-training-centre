// routes/apiRoutes.js

const express = require("express");
const router = express.Router();
const apiController = require("../controllers/apiController");
const { requireAuth, requireRole } = require("../middleware/authMiddleware");

// ── Courses ───────────────────────────────────────────────────
router.get("/courses",          apiController.getAllCourses);
router.get("/courses/:id",      apiController.getCourseById);
router.post("/courses",         requireAuth, requireRole("admin"), apiController.createCourse);
router.put("/courses/:id",      requireAuth, requireRole("admin"), apiController.updateCourse);
router.delete("/courses/:id",   requireAuth, requireRole("admin"), apiController.deleteCourse);

// ── Stats ─────────────────────────────────────────────────────
router.get("/stats",            apiController.getStats);

// ── External API ──────────────────────────────────────────────
router.get("/country/:name",    apiController.getCountry);

module.exports = router;