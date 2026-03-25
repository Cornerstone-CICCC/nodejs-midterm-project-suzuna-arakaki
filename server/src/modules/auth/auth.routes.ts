import { Router } from "express";
import authController from "./auth.controller";

const authRouter = Router();

authRouter.get("/signup", authController.getAuthSignup);
authRouter.post("/signup", authController.authSignup);
authRouter.get("/login", authController.getAuthLogin);
authRouter.post("/login", authController.authLogin);
authRouter.post("/logout", authController.authLogout);

export default authRouter;
