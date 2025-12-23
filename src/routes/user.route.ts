import express from "express";
import { idPipe } from "../pipes/global.pipe";
import { validateRequest } from "../middlewares/validation-request.middleware";
import { block, getAll, getById } from "../controllers/user.controller";
import { protect } from "../middlewares/protect.middleware";
import { onlyAdmin } from "../middlewares/admin.middleware";

const router = express.Router();

router.use(protect);

router.get("/", onlyAdmin, getAll);

router.get("/:id", idPipe, validateRequest, getById);

router.patch("/:id/block", idPipe, validateRequest, block);

export { router as userRouter };
