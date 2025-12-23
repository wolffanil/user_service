import jwt from "jsonwebtoken";

import type { UserPayload } from "../global";

export const signToken = (payload: UserPayload) => {
  //@ts-ignore
  return jwt.sign(payload, process.env.JWT_SECRET_KEY as jwt.Secret, {
    expiresIn: process.env.JWT_EXPIRES_IN,
  });
};
