import { param } from "express-validator";

export const idPipe = [
  param("id").notEmpty().isUUID().withMessage("id невалидный"),
];
