import User from "../models/user.model";
import { IUserCreatePayload } from "../types/user.types";

export const create = async (data: IUserCreatePayload) => {
  const user = new User(data);
  return user.save();
};

export const findByEmail = async (email: string) => {
  return User.findOne({ email });
};

export const findById = async (id: string) => {
  return User.findById(id);
};
