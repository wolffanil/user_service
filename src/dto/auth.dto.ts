import { body } from "express-validator";

export const registerDto = [
  body("email").trim().isEmail().withMessage("Email должен быть валидным"),
  body("password").trim().notEmpty().withMessage("Пароль обязательное поле"),
  body("fio").trim().notEmpty().withMessage("ФИО обязательное поле"),
  body("birthday")
    .trim()
    .notEmpty()
    .isDate()
    .withMessage("Дата рождение обязательное поле"),
];

export const loginDto = [
  body("email").trim().isEmail().withMessage("Email должен быть валидным"),
  body("password").trim().notEmpty().withMessage("Пароль обязательное поле"),
];
