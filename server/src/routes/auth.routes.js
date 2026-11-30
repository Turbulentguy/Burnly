import express from "express";
import { loginController } from "../controllers/auth.controller.js";
import { validate } from "../middleware/validate.js";
import { loginSchema } from "../lib/validators/auth.js";

const router = express.Router();

router.post("/auth/login", validate(loginSchema()), loginController);

export default router;