import { NextFunction, Request, Response } from "express";

/**
 * A higher-order function to catch errors in asynchronous route handlers.
 *
 * @param {Function} fn - The asynchronous function to wrap.
 * @returns {Function} A new function that wraps the provided function and catches any errors.
 */
export const catchAsync =
  (fn: any) => (req: Request, res: Response, next: NextFunction) => {
    Promise.resolve(fn(req, res, next)).catch((err) => next(err));
  };
