import { Router } from "express";
import { authorizeRoles, protect } from "../middleware/auth.js";
import { listBlogs, listUsers, removeBlog, removeUser, stats, updateUserRole } from "../controllers/adminController.js";

const router = Router();

router.use(protect, authorizeRoles("admin"));
router.get("/stats", stats);
router.get("/users", listUsers);
router.get("/blogs", listBlogs);
router.patch("/users/:id/role", updateUserRole);
router.delete("/users/:id", removeUser);
router.delete("/blogs/:id", removeBlog);

export default router;