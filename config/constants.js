// config/constants.js
// Centralised constants — avoids repeated magic strings across the codebase

const ROLES = {
    ADMIN:   "admin",
    TRAINER: "trainer",
    LEARNER: "learner"
};

const CACHE_TTL_MS = 60 * 1000; // 60 seconds

module.exports = { ROLES, CACHE_TTL_MS };