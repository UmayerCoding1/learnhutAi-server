import { ApiError } from "@/shared/utils/api-error.util";
import httpStatus from "http-status";
import * as userRepository from "../repositories/user.repository";
import { IUserCreatePayload } from "../types/user.types";

export const register = async (data: IUserCreatePayload) => {
  const user = await userRepository.findByEmail(data.email as string);
  if (user) {
    throw new ApiError(httpStatus.NOT_FOUND, "Already have an user!");
  }

  return await userRepository.create(data);
};
