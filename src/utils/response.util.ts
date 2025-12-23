import type { Response } from "express";

export const response = (
  res: Response,
  status: number,
  data: Object,
  message?: string
) => {
  res.status(status).json({
    message: message ? message : "success",
    data,
  });
};
