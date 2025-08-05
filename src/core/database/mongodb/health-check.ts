import mongoose from "mongoose";

export const checkMongoDBHealth = async (): Promise<boolean> => {
  const state = mongoose.connection.readyState;
  return state === 1; // 1 = connected
};
