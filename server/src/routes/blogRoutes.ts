import { Router } from "express";
import { addComment, createBlog, deleteBlog, getBlog, latestBlogs, listBlogs, listComments, relatedBlogs, toggleBookmark, toggleLike, trendingBlogs, updateBlog } from "../controllers/blogController.js";
import { protect } from "../middleware/auth.js";
import { upload } from "../middleware/upload.js";

const router = Router();

router.get("/", listBlogs);
router.get("/trending", trendingBlogs);
router.get("/latest", latestBlogs);
router.get("/:slug", getBlog);
router.get("/:slug/related", relatedBlogs);
router.post("/", protect, upload.single("thumbnail"), createBlog);
router.put("/:id", protect, upload.single("thumbnail"), updateBlog);
router.delete("/:id", protect, deleteBlog);
router.post("/:id/like", protect, toggleLike);
router.post("/:id/bookmark", protect, toggleBookmark);
router.get("/:id/comments", listComments);
router.post("/:id/comments", protect, addComment);

export default router;