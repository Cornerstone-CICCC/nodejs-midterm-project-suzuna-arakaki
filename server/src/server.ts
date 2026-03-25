import express, { Request, Response, NextFunction } from "express";
import dotenv from "dotenv";
dotenv.config();
import cors from "cors";
import cookieSession from "cookie-session";
import authRouter from "./modules/auth/auth.routes";

const app = express();

// frontend url
app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  }),
);

// set cookies info
const COOKIE_SESSION_KEY1 = process.env.COOKIE_SESSION_KEY1;
const COOKIE_SESSION_KEY2 = process.env.COOKIE_SESSION_KEY2;

if (!COOKIE_SESSION_KEY1 || !COOKIE_SESSION_KEY2) {
  throw new Error("Missing cookie sessions keys!");
}

app.use(
  cookieSession({
    name: "session",
    keys: [COOKIE_SESSION_KEY1, COOKIE_SESSION_KEY2],
    maxAge: 3 * 60 * 1000, // 3 minutes
    httpOnly: true,
  }),
);

app.use(express.json());
app.use(express.urlencoded({ extended: true })); // Form POST

// Routes
app.use("/auth", authRouter);

// Fallback
app.use((req: Request, res: Response, next: NextFunction) => {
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
