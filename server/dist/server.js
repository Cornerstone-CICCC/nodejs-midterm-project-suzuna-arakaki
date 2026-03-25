"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const dotenv_1 = __importDefault(require("dotenv"));
dotenv_1.default.config();
const cors_1 = __importDefault(require("cors"));
const cookie_session_1 = __importDefault(require("cookie-session"));
const auth_routes_1 = __importDefault(require("./modules/auth/auth.routes"));
const app = (0, express_1.default)();
// frontend url
app.use((0, cors_1.default)({
    origin: "http://localhost:5173",
    credentials: true,
}));
// set cookies info
const COOKIE_SESSION_KEY1 = process.env.COOKIE_SESSION_KEY1;
const COOKIE_SESSION_KEY2 = process.env.COOKIE_SESSION_KEY2;
if (!COOKIE_SESSION_KEY1 || !COOKIE_SESSION_KEY2) {
    throw new Error("Missing cookie sessions keys!");
}
app.use((0, cookie_session_1.default)({
    name: "session",
    keys: [COOKIE_SESSION_KEY1, COOKIE_SESSION_KEY2],
    maxAge: 3 * 60 * 1000, // 3 minutes
    httpOnly: true,
}));
app.use(express_1.default.json());
app.use(express_1.default.urlencoded({ extended: true })); // Form POST
// Routes
app.use("/auth", auth_routes_1.default);
// Fallback
app.use((req, res, next) => {
    res.status(404).send("Invalid route");
});
// Start server
const PORT = process.env.PORT;
if (!PORT) {
    throw new Error("Missing port");
}
app.listen(PORT, () => {
    console.log(`This server is running on http://localhost:${PORT}`);
});
