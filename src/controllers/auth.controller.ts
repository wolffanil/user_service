import type { Request, Response } from "express";
import { prisma } from "../config/prisma.config";
import { BadRequestError, ConflictError } from "../utils/errors";
import { Password } from "../utils/password.util";
import { signToken } from "../utils/jwt.util";
import { response } from "../utils/response.util";

export const register = async (req: Request, res: Response) => {
  const { fio, email, password, birthday } = req.body;

  const existEmail = await prisma.user.findUnique({
    where: {
      email,
    },
  });

  if (existEmail) throw new ConflictError("Email уже существует");

  const hashPassword = await Password.toHash(password);

  const user = await prisma.user.create({
    data: {
      email,
      fio,
      birthday: new Date(birthday),
      password: hashPassword,
    },
  });

  const token = signToken({
    id: user.id,
    role: user.role,
  });

  response(res, 201, {
    user,
    token,
  });
};

export const login = async (req: Request, res: Response) => {
  const { email, password } = req.body;

  const user = await prisma.user.findUnique({
    where: {
      email,
    },
    omit: {
      password: false,
    },
  });

  if (!user?.email || !(await Password.compare(user.password, password)))
    throw new BadRequestError("email или пароль неверны");

  const token = signToken({
    id: user.id,
    role: user.role,
  });

  response(res, 200, {
    user,
    token,
  });
};
