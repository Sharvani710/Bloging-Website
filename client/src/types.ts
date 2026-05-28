export interface UserPreview {
  id: string;
  name: string;
  username: string;
  email?: string;
  bio?: string;
  avatar?: string;
  role?: "user" | "admin";
  website?: string;
  location?: string;
  followers?: string[];
  following?: string[];
  bookmarks?: string[];
}

export interface BlogPost {
  _id: string;
  id?: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  format: "html" | "markdown";
  category: string;
  tags: string[];
  thumbnail?: string;
  author: UserPreview;
  status: "draft" | "published";
  summary?: string;
  readingTime: number;
  views: number;
  likesCount: number;
  commentsCount: number;
  bookmarksCount: number;
  featured: boolean;
  trendingScore: number;
  seoDescription?: string;
  seoKeywords?: string[];
  createdAt: string;
  updatedAt: string;
}

export interface Comment {
  _id: string;
  content: string;
  author: UserPreview;
  createdAt: string;
}

export interface ApiListResponse<T> {
  data: T[];
  meta?: {
    page: number;
    limit: number;
    total: number;
    pages: number;
    categories?: string[];
  };
}

export interface ApiResponse<T> {
  data: T;
}

export interface AuthState {
  token: string | null;
  user: UserPreview | null;
  loading: boolean;
}

export interface DashboardStats {
  postsCount: number;
  likesCount: number;
  commentsCount: number;
  bookmarksCount: number;
}

export interface DashboardPayload {
  posts: BlogPost[];
  stats: DashboardStats;
  bookmarks: BlogPost[];
}

export interface AdminStats {
  users: number;
  blogs: number;
  publishedBlogs: number;
  draftBlogs: number;
  categories: Array<{ _id: string; count: number }>;
  topBlogs: BlogPost[];
}