"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.requireAuth = void 0;
// What condition means “user is logged in”?
// What do you check in req.session?
// What should happen if not logged in?
// check if req.session is true
const requireAuth = (req, res, next) => {
    if (!req.session.userId) {
        return res.status(401).json({ error: "Unauthorized" });
    }
    next();
};
exports.requireAuth = requireAuth;
// check if role === "farmer" or "customer"
