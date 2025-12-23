import { type Request, type Response, type NextFunction } from "express";
import { CustomError } from "../utils/errors/custom.error";

export const errorHandler = (
  error: Error,
  req: Request,
  res: Response,
  next: NextFunction
) => {
  if (error instanceof CustomError) {
    return res
      .status(error.statusCode)
      .send({ errors: error.serializeErrors() });
  }

  console.log(error.message);

  res.status(400).send({
    errors: [
      {
        message: "Something went wrong",
      },
    ],
  });
};
