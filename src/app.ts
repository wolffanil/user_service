import express from "express";
import "express-async-errors";
import cors from "cors";
import dotenv from "dotenv";
import morgan from "morgan";
import helmet from "helmet";
import rateLimit from "express-rate-limit";

import { NotFoundError } from "./utils/errors";
import { errorHandler } from "./middlewares/error-handler.middleware";

import { authRouter } from "./routes/auth.route";
import { userRouter } from "./routes/user.route";

dotenv.config();

const app = express();

app.use(cors());

app.use(helmet());

const limiter = rateLimit({
  max: 100,
  windowMs: 60 * 60 * 100,
  message: "Too many requests on this IP, please try again in an hour!",
});

app.use("/api", limiter);

app.use(express.json({ limit: "10kb" }));

const NODE_ENV = process.env.NODE_ENV;

if (NODE_ENV === "development") {
  app.use(morgan("dev"));
}

app.use("/api/v1/auth", authRouter);
app.use("/api/v1/users", userRouter);

app.all("*", () => {
  throw new NotFoundError("Api route not found");
});

app.use(errorHandler);

export { app };
