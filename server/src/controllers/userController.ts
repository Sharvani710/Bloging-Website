import type { Request, Response } from "express";
import { Blog } from "../models/Blog.js";
import { User } from "../models/User.js";
import { AppError } from "../utils/appError.js";

function publicUser(user: any) {
  return {
    id: user._id,
    name: user.name,
    username: user.username,
    email: user.email,
    bio: user.bio,
    avatar: user.avatar,
    role: user.role,
    website: user.website,
    location: user.location,
    social: user.social,
    bookmarks: user.bookmarks ?? [],
    followers: user.followers ?? [],
    following: user.following ?? [],
    createdAt: user.createdAt,
  };
}

export async function getProfile(req: Request, res: Response) {
  const user = await User.findById(req.params.id).populate("bookmarks").populate("followers", "name username avatar").populate("following", "name username avatar");
  if (!user) throw new AppError("User not found", 404);
  const posts = await Blog.countDocuments({ author: user._id });
  res.json({ data: { ...publicUser(user), posts } });
}

export async function updateProfile(req: Request, res: Response) {
  const user = await User.findById(req.user.id).select("+password");
  if (!user) throw new AppError("User not found", 404);

  user.name = req.body.name ?? user.name;
  user.username = req.body.username ?? user.username;
  user.email = req.body.email ?? user.email;
  user.bio = req.body.bio ?? user.bio;
  user.avatar = req.body.avatar ?? user.avatar;
  user.website = req.body.website ?? user.website;
  user.location = req.body.location ?? user.location;
  user.social = { ...user.social, ...req.body.social };
  if (req.body.password) {
    user.password = req.body.password;
  }

  await user.save();
  res.json({ data: publicUser(user) });
}

export async function followToggle(req: Request, res: Response) {
  if (req.params.id === req.user.id) throw new AppError("You cannot follow yourself", 400);
  const target = await User.findById(req.params.id);
  const current = await User.findById(req.user.id);
  if (!target || !current) throw new AppError("User not found", 404);

  const followingIndex = current.following.findIndex((id) => id.toString() === target.id);
  if (followingIndex >= 0) {
    current.following.splice(followingIndex, 1);
    target.followers = target.followers.filter((id) => id.toString() !== current.id);
  } else {
    current.following.push(target.id);
    target.followers.push(current.id);
  }

  await Promise.all([current.save(), target.save()]);
  res.json({ following: followingIndex < 0, followersCount: target.followers.length });
}

export async function dashboard(req: Request, res: Response) {
  const userId = req.user.id;
  const [posts, totalLikes, totalComments, bookmarks] = await Promise.all([
    Blog.find({ author: userId }).sort({ createdAt: -1 }).limit(20),
    Blog.aggregate([{ $match: { author: userId } }, { $group: { _id: null, total: { $sum: "$likesCount" } } }]),
    Blog.aggregate([{ $match: { author: userId } }, { $group: { _id: null, total: { $sum: "$commentsCount" } } }]),
    User.findById(userId).populate("bookmarks"),
  ]);

  res.json({
    data: {
      posts,
      stats: {
        postsCount: posts.length,
        likesCount: totalLikes[0]?.total ?? 0,
        commentsCount: totalComments[0]?.total ?? 0,
        bookmarksCount: bookmarks?.bookmarks?.length ?? 0,
      },
      bookmarks: bookmarks?.bookmarks ?? [],
    },
  });
}