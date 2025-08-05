import { response } from "@/shared/utils/api-response.util";
import { catchAsync } from "@/shared/utils/catch-async";
import { Request, Response } from "express";
import httpStatus from "http-status";
import * as userService from "../services/user.service";

export const registerUser = catchAsync(async (req: Request, res: Response) => {
  const user = await userService.register(req.body);
  return res
    .status(httpStatus.CREATED)
    .send(response(httpStatus.CREATED, "User has been created", user));
});
