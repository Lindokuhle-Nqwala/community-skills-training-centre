// controllers/courseController.js

const courseRepository = require("../repositories/CourseRepository");

const ALLOWED_FIELDS = ["name", "fee", "description"];

function filterInput(body) {
    const filtered = {};
    ALLOWED_FIELDS.forEach(field => {
        if (body[field] !== undefined) filtered[field] = body[field];
    });
    return filtered;
}

function sanitise(value) {
    if (typeof value !== "string") return value;
    return value.replace(/<[^>]*>/g, "").trim();
}

// ============================================================
// GET /courses
// ============================================================
exports.list = async (req, res) => {
    console.log("[CourseController] list() called");

    try {
        const courses = await courseRepository.getAll();

        // Read and clear flash message from session
        const flash = req.session.flash || null;
        req.session.flash = null;

        console.log(`[CourseController] list() fetched ${courses.length} course(s)`);
        res.render("courses", { courses, title: "Available Courses", flash });
    } catch (error) {
        console.error("[CourseController] list() failed:", error.message);
        res.status(500).render("error", {
            title: "Something went wrong",
            message: "We could not load the courses. Please try again later."
        });
    }
};

// ============================================================
// GET /courses/:id
// ============================================================
exports.details = async (req, res) => {
    const id = req.params.id;
    console.log(`[CourseController] details() called — id: ${id}`);

    try {
        if (isNaN(id)) {
            console.warn(`[CourseController] details() invalid id: '${id}'`);
            return res.status(400).render("error", {
                title: "Invalid Request",
                message: "The course ID provided is not valid."
            });
        }
        res.send(`Course details for course ID: ${id}`);
    } catch (error) {
        console.error("[CourseController] details() failed:", error.message);
        res.status(500).render("error", {
            title: "Something went wrong",
            message: "We could not load the course details. Please try again later."
        });
    }
};

// ============================================================
// GET /courses/create
// ============================================================
exports.showCourseForm = (req, res) => {
    console.log(`[CourseController] showCourseForm() called by '${req.session?.user?.username}'`);

    try {
        res.render("courseForm", {
            title: "Add New Course",
            errors: [],
            oldInput: {}
        });
    } catch (error) {
        console.error("[CourseController] showCourseForm() failed:", error.message);
        res.status(500).render("error", {
            title: "Something went wrong",
            message: "We could not load the form. Please try again later."
        });
    }
};

// ============================================================
// POST /courses/create
// ============================================================
exports.createCourse = async (req, res) => {
    const user = req.session?.user?.username || "unknown";
    console.log(`[CourseController] createCourse() called by '${user}'`);

    const input = filterInput(req.body);
    const name        = sanitise(input.name || "");
    const fee         = input.fee;
    const description = sanitise(input.description || "");

    const errors = [];
    if (!name || name === "") errors.push("Course name is required");
    if (!fee || isNaN(fee) || fee <= 0) errors.push("Fee must be a valid number greater than 0");
    if (!description || description === "") errors.push("Description is required");

    if (errors.length > 0) {
        console.warn(`[CourseController] createCourse() validation failed for '${user}':`, errors);
        return res.render("courseForm", {
            title: "Add New Course",
            errors,
            oldInput: req.body
        });
    }

    try {
        const course = await courseRepository.create({
            name,
            fee: parseFloat(fee),
            description
        });

        console.log(`[CourseController] DATA CHANGE — course created by '${user}': id=${course.id}, name='${course.name}'`);

        // Store flash message in session then redirect — no dedicated success page needed
        req.session.flash = {
            type: "success",
            message: `Course "${course.name}" was created successfully.`
        };

        res.redirect("/courses");
    } catch (error) {
        console.error(`[CourseController] createCourse() failed for '${user}':`, error.message);
        res.status(500).render("error", {
            title: "Something went wrong",
            message: "We could not save the course. Please try again later."
        });
    }
};