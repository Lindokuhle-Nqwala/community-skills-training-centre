// controllers/authController.js

const bcrypt = require("bcrypt");

// Simulated user store
const users = [
    {
        id: 1,
        username: "admin",
        passwordHash: "$2b$10$HB8Y1ulhkSybKNjgJLESYeQ8FhQCCWO/2/DB6xfxNPQ5ns5gYEexu",
        role: "admin"
    },
    {
        id: 2,
        username: "trainer",
        passwordHash: "$2b$10$KIx2bHmMjpCgSHHEr3UKUOjmQmMjGSD8w5b6wMjvNJq6zH6U/Eqwm",
        role: "trainer"
    }
];

// ============================================================
// GET /login — Show login form
// ============================================================
exports.showLogin = (req, res) => {
    console.log("[Auth] Login page accessed");

    if (req.session && req.session.user) {
        console.log(`[Auth] Already logged in as '${req.session.user.username}' — redirecting to dashboard`);
        return res.redirect("/dashboard");
    }

    res.render("login", { title: "Login", error: null });
};

// ============================================================
// POST /login — Handle login form submission
// ============================================================
exports.login = async (req, res) => {
    const { username, password } = req.body;

    console.log(`[Auth] Login attempt for username: '${username}'`);

    const user = users.find(u => u.username === username);

    if (!user) {
        console.warn(`[Auth] LOGIN FAILED — username not found: '${username}'`);
        return res.render("login", {
            title: "Login",
            error: "Invalid username or password."
        });
    }

    try {
        const match = await bcrypt.compare(password, user.passwordHash);

        if (!match) {
            console.warn(`[Auth] LOGIN FAILED — wrong password for username: '${username}'`);
            return res.render("login", {
                title: "Login",
                error: "Invalid username or password."
            });
        }

        req.session.user = {
            id: user.id,
            username: user.username,
            role: user.role
        };

        console.log(`[Auth] LOGIN SUCCESS — username: '${username}', role: '${user.role}'`);
        res.redirect("/dashboard");

    } catch (error) {
        console.error(`[Auth] Login error for '${username}':`, error.message);
        res.status(500).render("error", {
            title: "Something went wrong",
            message: "Login failed. Please try again later."
        });
    }
};

// ============================================================
// GET /logout — Destroy session and redirect
// ============================================================
exports.logout = (req, res) => {
    const username = req.session.user?.username || "unknown";

    req.session.destroy(err => {
        if (err) {
            console.error(`[Auth] Session destroy failed for '${username}':`, err.message);
        } else {
            console.log(`[Auth] LOGOUT — user '${username}' session ended`);
        }
        res.redirect("/login");
    });
};