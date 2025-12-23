import type { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";

import { NotAuthorizedError } from "../utils/errors";
import type { UserPayload } from "../global";

declare global {
  namespace Express {
    interface Request {
      currentUser?: UserPayload;
    }
  }
}

export const protect = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  let token;

  if (
    req.headers.authorization &&
    req.headers.authorization.startsWith("Bearer")
  ) {
    token = req.headers.authorization.split(" ")[1];
  }

  if (!token) {
    throw new NotAuthorizedError();
  }

  const decoded = jwt.verify(
    token,
    process.env.JWT_SECRET_KEY as jwt.Secret
  ) as UserPayload;

  req.currentUser = {
    id: decoded.id,
    role: decoded.role,
  };

  next();
};
