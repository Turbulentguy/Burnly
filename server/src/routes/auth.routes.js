import express from "express";
import { loginController, registerController } from "../controllers/auth.controller.js";
import { validate } from "../middleware/validate.js";
import { loginSchema, registerSchema } from "../lib/validators/auth.js";
import authRateLimit from "../middleware/rateLimit.js";

const router = express.Router();

router.post("/auth/login", authRateLimit, validate(loginSchema()), loginController);

router.post("/auth/register", authRateLimit, validate(registerSchema()), registerController)

export default router;