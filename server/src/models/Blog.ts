import { Schema, model, type HydratedDocument, Types } from "mongoose";

export interface IBlog {
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  format: "html" | "markdown";
  category: string;
  tags: string[];
  thumbnail: string;
  author: Types.ObjectId;
  status: "draft" | "published";
  summary: string;
  readingTime: number;
  views: number;
  likesCount: number;
  commentsCount: number;
  bookmarksCount: number;
  featured: boolean;
  trendingScore: number;
  seoDescription: string;
  seoKeywords: string[];
}

const blogSchema = new Schema<IBlog>(
  {
    title: { type: String, required: true, trim: true },
    slug: { type: String, required: true, unique: true, index: true },
    excerpt: { type: String, required: true, trim: true },
    content: { type: String, required: true },
    format: { type: String, enum: ["html", "markdown"], default: "html" },
    category: { type: String, required: true, trim: true },
    tags: [{ type: String, trim: true, lowercase: true }],
    thumbnail: { type: String, default: "" },
    author: { type: Schema.Types.ObjectId, ref: "User", required: true },
    status: { type: String, enum: ["draft", "published"], default: "published" },
    summary: { type: String, default: "" },
    readingTime: { type: Number, default: 1 },
    views: { type: Number, default: 0 },
    likesCount: { type: Number, default: 0 },
    commentsCount: { type: Number, default: 0 },
    bookmarksCount: { type: Number, default: 0 },
    featured: { type: Boolean, default: false },
    trendingScore: { type: Number, default: 0 },
    seoDescription: { type: String, default: "" },
    seoKeywords: [{ type: String, trim: true, lowercase: true }],
  },
  { timestamps: true }
);

export type IBlogDocument = HydratedDocument<IBlog>;

export const Blog = model<IBlog>("Blog", blogSchema);