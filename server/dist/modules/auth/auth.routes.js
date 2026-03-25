"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const auth_controller_1 = __importDefault(require("./auth.controller"));
const authRouter = (0, express_1.Router)();
authRouter.get("/signup", auth_controller_1.default.getAuthSignup);
authRouter.post("/signup", auth_controller_1.default.authSignup);
authRouter.get("/login", auth_controller_1.default.getAuthLogin);
authRouter.post("/login", auth_controller_1.default.authLogin);
authRouter.post("/logout", auth_controller_1.default.authLogout);
exports.default = authRouter;
