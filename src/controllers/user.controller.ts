import { type Request, type Response } from "express";
import { prisma } from "../config/prisma.config";
import { ForbiddenError, NotFoundError } from "../utils/errors";
import { RoleUser } from "../generated/prisma/enums";
import { response } from "../utils/response.util";

export const getById = async (req: Request, res: Response) => {
  const userId = req.params.id;
  const currentUser = req.currentUser;

  const user = await prisma.user.findUnique({
    where: {
      id: userId,
    },
  });

  if (!user?.id) throw new NotFoundError("Пользователь не найден");

  if (user.id !== currentUser?.id && currentUser?.role !== RoleUser.ADMIN)
    throw new ForbiddenError();

  response(res, 200, {
    user,
  });
};

export const getAll = async (req: Request, res: Response) => {
  const users = await prisma.user.findMany({
    where: {
      role: {
        not: RoleUser.ADMIN,
      },
    },
  });

  response(res, 200, {
    users,
  });
};

export const block = async (req: Request, res: Response) => {
  const userId = req.params.id;
  const currentUser = req.currentUser;

  const user = await prisma.user.findUnique({
    where: {
      id: userId,
    },
    select: {
      id: true,
    },
  });

  if (!user?.id) throw new NotFoundError("Пользователь не найден");

  if (user.id !== currentUser?.id && currentUser?.role !== RoleUser.ADMIN)
    throw new ForbiddenError();

  await prisma.user.update({
    where: {
      id: userId,
    },
    data: {
      active: false,
    },
  });

  response(res, 200, {});
};
