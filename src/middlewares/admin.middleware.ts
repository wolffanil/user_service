import type { Request, Response, NextFunction } from "express";
import { ForbiddenError } from "../utils/errors";
import { RoleUser } from "../generated/prisma/enums";

export const onlyAdmin = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  if (req?.currentUser?.role !== RoleUser.ADMIN) {
    throw new ForbiddenError();
  }

  next();
};
