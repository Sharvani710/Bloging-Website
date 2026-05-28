import type { Request, Response } from "express";
import { User } from "../models/User.js";
import { AppError } from "../utils/appError.js";
import { signToken } from "../utils/jwt.js";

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

export async function register(req: Request, res: Response) {
  const { name, username, email, password } = req.body;
  const existing = await User.findOne({ $or: [{ email }, { username }] });
  if (existing) throw new AppError("User already exists", 409);

  const user = await User.create({ name, username: username.toLowerCase(), email: email.toLowerCase(), password });
  const token = signToken(user.id, user.role);
  res.status(201).json({ token, user: publicUser(user) });
}

export async function login(req: Request, res: Response) {
  const { email, password } = req.body;
  const user = (await User.findOne({ email: email.toLowerCase() }).select("+password")) as any;
  if (!user) throw new AppError("Invalid credentials", 401);

  const isMatch = await user.comparePassword(password);
  if (!isMatch) throw new AppError("Invalid credentials", 401);

  const token = signToken(user.id, user.role);
  res.json({ token, user: publicUser(user) });
}

export async function me(req: Request, res: Response) {
  res.json({ user: publicUser(req.user) });
}