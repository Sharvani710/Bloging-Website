import type { Request, Response } from "express";
import { Blog } from "../models/Blog.js";
import { Comment } from "../models/Comment.js";
import { Like } from "../models/Like.js";
import { User } from "../models/User.js";
import { AppError } from "../utils/appError.js";
import { createSlug } from "../utils/slug.js";
import { buildSummary } from "../utils/summary.js";
import { estimateReadingTime } from "../utils/readingTime.js";
import { getPagination } from "../utils/pagination.js";

function parseTags(tags: unknown) {
  if (Array.isArray(tags)) return tags.map((tag) => String(tag).trim()).filter(Boolean);
  if (typeof tags === "string") return tags.split(",").map((tag) => tag.trim()).filter(Boolean);
  return [];
}

async function ensureOwnership(blogId: string, userId: string, role: string) {
  const blog = await Blog.findById(blogId);
  if (!blog) throw new AppError("Blog not found", 404);
  if (blog.author.toString() !== userId && role !== "admin") {
    throw new AppError("Forbidden", 403);
  }
  return blog;
}

export async function listBlogs(req: Request, res: Response) {
  const { page, limit, skip } = getPagination(req.query.page, req.query.limit);
  const { search, category, tag, sort = "latest", author, featured } = req.query;

  const query: Record<string, unknown> = { status: "published" };
  if (search) query.$or = [{ title: { $regex: search, $options: "i" } }, { excerpt: { $regex: search, $options: "i" } }, { tags: { $in: [new RegExp(String(search), "i")] } }];
  if (category) query.category = category;
  if (tag) query.tags = { $in: [tag] };
  if (author) query.author = author;
  if (featured === "true") query.featured = true;

  const sortMap = {
    latest: { createdAt: -1 as const },
    oldest: { createdAt: 1 as const },
    trending: { trendingScore: -1 as const, views: -1 as const },
    popular: { likesCount: -1 as const, commentsCount: -1 as const },
  };

  const [blogs, total, categories] = await Promise.all([
    Blog.find(query).populate("author", "name username avatar role").sort(sortMap[sort as keyof typeof sortMap] ?? sortMap.latest).skip(skip).limit(limit),
    Blog.countDocuments(query),
    Blog.distinct("category"),
  ]);

  res.json({
    data: blogs,
    meta: {
      page,
      limit,
      total,
      pages: Math.ceil(total / limit),
      categories,
    },
  });
}

export async function getBlog(req: Request, res: Response) {
  const blog = await Blog.findOne({ slug: req.params.slug }).populate("author", "name username avatar bio role website location");
  if (!blog) throw new AppError("Blog not found", 404);
  blog.views += 1;
  blog.trendingScore = blog.likesCount * 2 + blog.commentsCount * 3 + blog.views;
  await blog.save();
  res.json({ data: blog });
}

export async function createBlog(req: Request, res: Response) {
  const { title, excerpt, content, format = "html", category, tags, thumbnail, status = "published", seoDescription = "", seoKeywords = "" } = req.body;
  const slug = createSlug(title);
  const blog = await Blog.create({
    title,
    slug,
    excerpt,
    content,
    format,
    category,
    tags: parseTags(tags),
    thumbnail: thumbnail ?? req.file?.path ?? "",
    author: req.user.id,
    status,
    summary: buildSummary(content),
    readingTime: estimateReadingTime(content),
    seoDescription: seoDescription || excerpt,
    seoKeywords: parseTags(seoKeywords),
    featured: false,
  });
  res.status(201).json({ data: blog });
}

export async function updateBlog(req: Request, res: Response) {
  const blog = await ensureOwnership(req.params.id, req.user.id, req.user.role);
  const nextTitle = req.body.title ?? blog.title;
  const nextContent = req.body.content ?? blog.content;

  blog.title = nextTitle;
  blog.slug = createSlug(nextTitle);
  blog.excerpt = req.body.excerpt ?? blog.excerpt;
  blog.content = nextContent;
  blog.format = req.body.format ?? blog.format;
  blog.category = req.body.category ?? blog.category;
  blog.tags = parseTags(req.body.tags) || blog.tags;
  blog.thumbnail = req.body.thumbnail ?? req.file?.path ?? blog.thumbnail;
  blog.status = req.body.status ?? blog.status;
  blog.summary = buildSummary(nextContent);
  blog.readingTime = estimateReadingTime(nextContent);
  blog.seoDescription = req.body.seoDescription ?? blog.seoDescription;
  blog.seoKeywords = parseTags(req.body.seoKeywords) || blog.seoKeywords;
  await blog.save();
  res.json({ data: blog });
}

export async function deleteBlog(req: Request, res: Response) {
  const blog = await ensureOwnership(req.params.id, req.user.id, req.user.role);
  await Promise.all([Blog.deleteOne({ _id: blog._id }), Like.deleteMany({ blog: blog._id }), Comment.deleteMany({ blog: blog._id })]);
  res.json({ message: "Blog deleted" });
}

export async function toggleLike(req: Request, res: Response) {
  const blog = await Blog.findById(req.params.id);
  if (!blog) throw new AppError("Blog not found", 404);

  const existing = await Like.findOne({ blog: blog._id, user: req.user.id });
  if (existing) {
    await existing.deleteOne();
    blog.likesCount = Math.max(0, blog.likesCount - 1);
  } else {
    await Like.create({ blog: blog._id, user: req.user.id });
    blog.likesCount += 1;
  }

  blog.trendingScore = blog.likesCount * 2 + blog.commentsCount * 3 + blog.views;
  await blog.save();
  res.json({ liked: !existing, likesCount: blog.likesCount });
}

export async function toggleBookmark(req: Request, res: Response) {
  const blog = await Blog.findById(req.params.id);
  if (!blog) throw new AppError("Blog not found", 404);

  const user = await User.findById(req.user.id);
  if (!user) throw new AppError("User not found", 404);

  const index = user.bookmarks.findIndex((bookmark) => bookmark.toString() === blog.id);
  if (index >= 0) {
    user.bookmarks.splice(index, 1);
    blog.bookmarksCount = Math.max(0, blog.bookmarksCount - 1);
  } else {
    user.bookmarks.push(blog.id);
    blog.bookmarksCount += 1;
  }

  await Promise.all([user.save(), blog.save()]);
  res.json({ bookmarked: index < 0, bookmarksCount: blog.bookmarksCount, bookmarks: user.bookmarks });
}

export async function addComment(req: Request, res: Response) {
  const blog = await Blog.findById(req.params.id);
  if (!blog) throw new AppError("Blog not found", 404);

  const comment = await Comment.create({
    blog: blog._id,
    author: req.user.id,
    content: req.body.content,
    parentComment: req.body.parentComment ?? null,
  });

  blog.commentsCount += 1;
  blog.trendingScore = blog.likesCount * 2 + blog.commentsCount * 3 + blog.views;
  await blog.save();

  const author = await User.findById(blog.author);
  if (author?.email && author.email !== req.user.email) {
    await Promise.resolve();
  }

  res.status(201).json({ data: comment });
}

export async function listComments(req: Request, res: Response) {
  const comments = await Comment.find({ blog: req.params.id }).populate("author", "name username avatar").sort({ createdAt: -1 });
  res.json({ data: comments });
}

export async function trendingBlogs(_req: Request, res: Response) {
  const data = await Blog.find({ status: "published" }).sort({ trendingScore: -1, views: -1 }).limit(6).populate("author", "name username avatar");
  res.json({ data });
}

export async function latestBlogs(_req: Request, res: Response) {
  const data = await Blog.find({ status: "published" }).sort({ createdAt: -1 }).limit(6).populate("author", "name username avatar");
  res.json({ data });
}

export async function relatedBlogs(req: Request, res: Response) {
  const blog = await Blog.findOne({ slug: req.params.slug });
  if (!blog) throw new AppError("Blog not found", 404);
  const data = await Blog.find({ _id: { $ne: blog._id }, $or: [{ category: blog.category }, { tags: { $in: blog.tags } }] }).limit(4).populate("author", "name username avatar");
  res.json({ data });
}