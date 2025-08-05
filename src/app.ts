import { ApiError } from "@/shared/utils/api-error.util";
import * as morgan from "@/shared/utils/morgan.util";
import compression from "compression";
import cors from "cors";
import express, { Express } from "express";
import helmet from "helmet";
import httpStatus from "http-status";
import v1Router from "./api/v1/routes";
import { envs } from "./config";
import {
  errorConverter,
  errorHandler,
} from "./core/middlewares/error.middleware";
import { rateLimiter } from "./core/middlewares/rate-limit.middleware";

const app: Express = express();

if (envs.env !== "test") {
  app.use(morgan.successHandler);
  app.use(morgan.errorHandler);
}

app.use(helmet());
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(compression());

app.use(rateLimiter);

// home routes
app.get("/", (req, res) => {
  return res.status(200).json({
    message: "Welcome to the API",
    status: "success",
    status_code: 200,
  });
});

// api routes
app.use("/api/v1", v1Router);

app.use((_req, _res, next) => {
  next(new ApiError(httpStatus.NOT_FOUND, "Not found"));
});

app.use(errorConverter);
app.use(errorHandler);

export default app;
