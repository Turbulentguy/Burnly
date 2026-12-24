import express from "express";
import { requireAuth } from "../middleware/requireAuth.js";
import { validate } from "../middleware/validate.js";
import { createUserProfileSchema } from "../lib/validators/profile.js";
import { createUserProfileController, getUserProfileController } from "../controllers/profile.controller.js";

const router = express.Router();

router.post("/profile", requireAuth, validate(createUserProfileSchema()), createUserProfileController);
router.get("/profile/me", requireAuth, getUserProfileController);

export default router;