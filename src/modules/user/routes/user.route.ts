import { validate } from "@/core/middlewares/validate.middleware";
import { Router } from "express";
import * as userControllers from "../controller/user.controller";
import * as userValidators from "../validators/user.validator";

const router: Router = Router();

router
  .route("/")
  .post(
    validate(userValidators.createUserSchema),
    userControllers.registerUser
  );

export { router as userRouter };
