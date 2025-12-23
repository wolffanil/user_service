import express from "express";
import { loginDto, registerDto } from "../dto/auth.dto";
import { validateRequest } from "../middlewares/validation-request.middleware";
import { login, register } from "../controllers/auth.controller";

const router = express.Router();

router.post("/register", registerDto, validateRequest, register);

router.post("/login", loginDto, validateRequest, login);

export { router as authRouter };
