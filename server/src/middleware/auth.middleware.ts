import { Request, Response, NextFunction } from "express";

// What condition means “user is logged in”?
// What do you check in req.session?
// What should happen if not logged in?

// check if req.session is true
export const requireAuth = (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  if (!req.session!.userId) {
    return res.status(401).json({ error: "Unauthorized" });
  }
  next();
};
// check if role === "farmer" or "customer"
