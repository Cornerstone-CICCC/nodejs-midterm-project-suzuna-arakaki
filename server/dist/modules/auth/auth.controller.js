"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const user_model_1 = __importDefault(require("../users/user.model"));
const bcrypt_1 = __importDefault(require("bcrypt"));
const zxcvbn_1 = __importDefault(require("zxcvbn"));
const getAuthSignup = (req, res) => {
    res.status(200).json({ message: "Signup page" });
    return;
};
const authSignup = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const { username, email, password } = req.body;
    if (!username.trim() || !email.trim() || !password.trim()) {
        res.status(400).json({
            error: "Please fill out all input",
        });
        return;
    }
    const passwordScore = (0, zxcvbn_1.default)(password).score;
    if (passwordScore <= 2) {
        res.status(400).json({
            error: "Password is too weak",
        });
        return;
    }
    const newUser = yield user_model_1.default.createUser(username, email, password);
    if (!newUser) {
        res.status(400).json({
            error: "Email is already taken",
        });
        return;
    }
    req.session.userId = newUser.id;
    res.status(201).json({
        id: newUser.id,
        username: newUser.username,
        email: newUser.email,
    });
});
const getAuthLogin = (req, res) => {
    res.status(200).json({ message: "Login page" });
    return;
};
const authLogin = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const { email, password } = req.body;
    if (!email.trim() || !password.trim()) {
        res.status(400).json({ error: "Can not be empty email or password" });
        return;
    }
    const foundUser = user_model_1.default.findByEmail(email);
    if (!foundUser) {
        res.status(400).json({ message: "Invalid email or password" });
        return;
    }
    const isMatch = yield bcrypt_1.default.compare(password, foundUser.password);
    if (!isMatch) {
        res.status(400).json({ message: "Invalid email or password" });
        return;
    }
    req.session.userId = foundUser.id;
    if (req.session.role === "farmer") {
        res.status(200).json({
            user: {
                id: foundUser.id,
                username: foundUser.username,
                email: foundUser.email,
            },
            redirectTo: "/farmerDashboard",
        });
    }
    res.status(200).json({
        user: {
            id: foundUser.id,
            username: foundUser.username,
            emial: foundUser.email,
        },
    });
});
const authLogout = (req, res) => {
    req.session = null;
    res.status(200).json({ message: "Logged out" });
};
exports.default = {
    getAuthSignup,
    authSignup,
    getAuthLogin,
    authLogin,
    authLogout,
};
