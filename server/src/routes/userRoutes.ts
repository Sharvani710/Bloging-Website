import { Router } from "express";
import { dashboard, followToggle, getProfile, updateProfile } from "../controllers/userController.js";
import { protect } from "../middleware/auth.js";

const router = Router();

router.get("/me/dashboard", protect, dashboard);
router.patch("/me", protect, updateProfile);
router.get("/:id", getProfile);
router.post("/:id/follow", protect, followToggle);

export default router;