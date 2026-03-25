import { Request, Response } from "express";
import userModel from "../users/user.model";
import type { User } from "../users/user.types";
import bcrypt from "bcrypt";
import zxcvbn from "zxcvbn";

const getAuthSignup = (req: Request, res: Response) => {
  res.status(200).json({ message: "Signup page" });
  return;
};

const authSignup = async (req: Request, res: Response) => {
  const { username, email, password } = req.body;
  if (!username.trim() || !email.trim() || !password.trim()) {
    res.status(400).json({
      error: "Please fill out all input",
    });
    return;
  }
  const passwordScore = zxcvbn(password).score;
  if (passwordScore <= 2) {
    res.status(400).json({
      error: "Password is too weak",
    });
    return;
  }

  const newUser: User | null = await userModel.createUser(
    username,
    email,
    password,
  );
  if (!newUser) {
    res.status(400).json({
      error: "Email is already taken",
    });
    return;
  }

  req.session!.userId = newUser.id;

  res.status(201).json({
    id: newUser.id,
    username: newUser.username,
    email: newUser.email,
  });
};

const getAuthLogin = (req: Request, res: Response) => {
  res.status(200).json({ message: "Login page" });
  return;
};

const authLogin = async (req: Request, res: Response) => {
  const { email, password } = req.body;
  if (!email.trim() || !password.trim()) {
    res.status(400).json({ error: "Can not be empty email or password" });
    return;
  }

  const foundUser = userModel.findByEmail(email);
  if (!foundUser) {
    res.status(400).json({ message: "Invalid email or password" });
    return;
  }

  const isMatch: boolean = await bcrypt.compare(password, foundUser.password);
  if (!isMatch) {
    res.status(400).json({ message: "Invalid email or password" });
    return;
  }
  req.session!.userId = foundUser.id;

  if (req.session!.role === "farmer") {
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
};

const authLogout = (req: Request, res: Response) => {
  req.session = null;

  res.status(200).json({ message: "Logged out" });
};

export default {
  getAuthSignup,
  authSignup,
  getAuthLogin,
  authLogin,
  authLogout,
};
