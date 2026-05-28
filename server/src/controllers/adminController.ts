import type { Request, Response } from "express";
import { Blog } from "../models/Blog.js";
import { User } from "../models/User.js";

export async function stats(_req: Request, res: Response) {
  const [users, blogs, publishedBlogs, draftBlogs, categories, topBlogs] = await Promise.all([
    User.countDocuments(),
    Blog.countDocuments(),
    Blog.countDocuments({ status: "published" }),
    Blog.countDocuments({ status: "draft" }),
    Blog.aggregate([{ $group: { _id: "$category", count: { $sum: 1 } } }, { $sort: { count: -1 } }]),
    Blog.find().sort({ views: -1 }).limit(5).populate("author", "name username avatar"),
  ]);

  res.json({
    data: {
      users,
      blogs,
      publishedBlogs,
      draftBlogs,
      categories,
      topBlogs,
    },
  });
}

export async function listUsers(_req: Request, res: Response) {
  const users = await User.find().sort({ createdAt: -1 });
  res.json({ data: users });
}

export async function listBlogs(_req: Request, res: Response) {
  const blogs = await Blog.find().sort({ createdAt: -1 }).populate("author", "name username avatar role");
  res.json({ data: blogs });
}

export async function updateUserRole(req: Request, res: Response) {
  const user = await User.findByIdAndUpdate(req.params.id, { role: req.body.role }, { new: true });
  res.json({ data: user });
}

export async function removeUser(req: Request, res: Response) {
  await User.findByIdAndDelete(req.params.id);
  res.json({ message: "User removed" });
}

export async function removeBlog(req: Request, res: Response) {
  await Blog.findByIdAndDelete(req.params.id);
  res.json({ message: "Blog removed" });
}