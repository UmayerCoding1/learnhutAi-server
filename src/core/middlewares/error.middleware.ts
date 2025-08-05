import { envs } from "@/config";
import { ApiError } from "@/shared/utils/api-error.util";
import { logger } from "@/shared/utils/logger.util";
import { NextFunction, Request, Response } from "express";
import httpStatus from "http-status";
import mongoose from "mongoose";

export const errorConverter = (
  err: any,
  _req: Request,
  _res: Response,
  next: NextFunction
): void => {
  let error = err;

  if (err instanceof mongoose.Error.ValidationError) {
    error = new ApiError(httpStatus.BAD_REQUEST, err.message);
  } else if (err instanceof mongoose.Error.CastError) {
    error = new ApiError(httpStatus.BAD_REQUEST, "Invalid ID format");
  } else if (err.name === "MongoServerError" && err.code === 11000) {
    const duplicatedField = Object.keys(err.keyValue).join(", ");
    error = new ApiError(
      httpStatus.CONFLICT,
      `Duplicate value for: ${duplicatedField}`
    );

    // Fallback for any other non-ApiError
  } else if (!(error instanceof ApiError)) {
    const status_code = error.status_code || httpStatus.INTERNAL_SERVER_ERROR;
    const message = error.message || "Internal Server Error";
    error = new ApiError(status_code, message);
  }

  next(error);
};

export const errorHandler = (
  err: ApiError,
  _req: Request,
  res: Response,
  _next: NextFunction
): Response => {
  const response = {
    status: false,
    status_code: err.status_code,
    message: err.message,
    timestamp: err.timestamp,
  };

  if (envs.env === "development") {
    logger.error(err);
    Object.assign(response, { stack: err.stack });
  }

  return res.status(err.status_code).json(response);
};
