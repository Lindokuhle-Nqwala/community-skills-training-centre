// middleware/authMiddleware.js

// ── requireAuth ───────────────────────────────────────────────
function requireAuth(req, res, next) {
    if (!req.session || !req.session.user) {
        console.warn(`[Auth] ACCESS DENIED — unauthenticated request blocked: ${req.method} ${req.url}`);
        return res.redirect("/login");
    }

    console.log(`[Auth] Authenticated access: '${req.session.user.username}' → ${req.method} ${req.url}`);
    next();
}

// ── requireRole ───────────────────────────────────────────────
function requireRole(...roles) {
    return function (req, res, next) {
        const user = req.session && req.session.user;

        if (!user) {
            console.warn(`[Auth] ACCESS DENIED — no session on role-protected route: ${req.url}`);
            return res.redirect("/login");
        }

        if (!roles.includes(user.role)) {
            console.warn(`[Auth] ACCESS DENIED — role '${user.role}' is not allowed on: ${req.url} (requires: ${roles.join(", ")})`);
            return res.status(403).render("error", {
                title: "Forbidden",
                message: "You do not have permission to access this page."
            });
        }

        console.log(`[Auth] Role '${user.role}' authorised for: ${req.url}`);
        next();
    };
}

module.exports = { requireAuth, requireRole };