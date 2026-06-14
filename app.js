require("dotenv").config();

const express = require("express");
const path = require("path");
const session = require("express-session");
const expressLayouts = require("express-ejs-layouts");
const { requireAuth } = require("./middleware/authMiddleware");
const homeRoutes = require("./routes/homeRoutes");
const courseRoutes = require("./routes/courseRoutes");
const loginRoutes = require("./routes/loginRoutes");
const apiRoutes = require("./routes/apiRoutes");
const sequelize = require("./config/database");

const app = express();
const PORT = process.env.PORT || 3000;
const IS_PRODUCTION = process.env.NODE_ENV === "production";

// ============================================================
// View engine setup
// ============================================================
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));
app.use(expressLayouts);
app.set("layout", "layouts/main");


// ============================================================
// Body parser
// ============================================================
app.use(express.json());
app.use(express.urlencoded({ extended: true }));


// ============================================================
// Session — secret loaded from environment variable
// ============================================================
app.use(session({
    secret: process.env.SESSION_SECRET || "fallback-dev-secret",
    resave: false,
    saveUninitialized: false,
    cookie: {
        maxAge: 1000 * 60 * 60,
        secure: IS_PRODUCTION   // HTTPS-only cookies in production
    }
}));


// ============================================================
// Make session user available to all views
// ============================================================
app.use((req, res, next) => {
    res.locals.user = req.session.user || null;
    next();
});


// ============================================================
// Static files — longer cache in production, no cache in dev
// ============================================================
app.use(express.static(path.join(__dirname, "public"), {
    maxAge: IS_PRODUCTION ? "7d" : 0
}));


// ============================================================
// Logging middleware
// ============================================================
app.use((req, res, next) => {
    const start = Date.now();
    res.on("finish", () => {
        const duration = Date.now() - start;
        console.log(`${req.method} ${req.url} - ${duration}ms`);
    });
    next();
});


// ============================================================
// ROUTES
// ============================================================
app.use("/", loginRoutes);
app.use("/", homeRoutes);
app.use("/", courseRoutes);
app.use("/api", apiRoutes);

app.get("/dashboard", requireAuth, (req, res) => {
    res.render("dashboard", { title: "Dashboard", user: req.session.user });
});


// ============================================================
// 404 handler
// ============================================================
app.use((req, res) => {
    res.status(404).sendFile(path.join(__dirname, "public", "404.html"));
});


// ============================================================
// Start server
// ============================================================
const server = app.listen(PORT, () => {
    console.log(`Server running in ${process.env.NODE_ENV || "development"} mode on http://localhost:${PORT}`);
});


// ============================================================
// Graceful shutdown — handles SIGTERM from hosting platforms
// ============================================================
process.on("SIGTERM", () => {
    console.log("SIGTERM received — closing server gracefully");
    server.close(() => {
        console.log("Server closed");
        sequelize.close().then(() => {
            console.log("Database connection closed");
            process.exit(0);
        });
    });
});


// ============================================================
// Database — sync only in development
// ============================================================
sequelize.authenticate()
    .then(() => console.log("Connected to SQLite database"))
    .catch((error) => console.error("Database connection failed:", error));

if (!IS_PRODUCTION) {
    sequelize.sync()
        .then(() => console.log("Tables synced (development only)"))
        .catch((error) => console.error("Sync failed:", error));
}