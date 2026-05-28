import axios from "axios";
import type { AdminStats, ApiListResponse, ApiResponse, AuthState, BlogPost, Comment, DashboardPayload, UserPreview } from "../types";

const baseURL = import.meta.env.VITE_API_URL ?? "http://localhost:5000/api";

export const api = axios.create({ baseURL });

api.interceptors.request.use((config) => {
  const token = localStorage.getItem("inkspire-token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export function setAuthToken(token: string | null) {
  if (token) {
    api.defaults.headers.common.Authorization = `Bearer ${token}`;
  } else {
    delete api.defaults.headers.common.Authorization;
  }
}

export async function login(payload: { email: string; password: string }) {
  return api.post<ApiResponse<{ token: string; user: UserPreview }>>("/auth/login", payload);
}

export async function register(payload: { name: string; username: string; email: string; password: string }) {
  return api.post<ApiResponse<{ token: string; user: UserPreview }>>("/auth/register", payload);
}

export async function getCurrentUser() {
  return api.get<ApiResponse<{ user: UserPreview }>>("/auth/me");
}

export async function fetchBlogs(params: Record<string, string | number | undefined>) {
  const searchParams = new URLSearchParams();
  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== "") searchParams.set(key, String(value));
  });
  return api.get<ApiListResponse<BlogPost>>(`/blogs?${searchParams.toString()}`);
}

export async function fetchTrending() {
  return api.get<ApiResponse<BlogPost[]>>("/blogs/trending");
}

export async function fetchLatest() {
  return api.get<ApiResponse<BlogPost[]>>("/blogs/latest");
}

export async function fetchBlog(slug: string) {
  return api.get<ApiResponse<BlogPost>>(`/blogs/${slug}`);
}

export async function fetchRelated(slug: string) {
  return api.get<ApiResponse<BlogPost[]>>(`/blogs/${slug}/related`);
}

export async function fetchComments(id: string) {
  return api.get<ApiResponse<Comment[]>>(`/blogs/${id}/comments`);
}

export async function createComment(id: string, content: string, parentComment?: string) {
  return api.post<ApiResponse<Comment>>(`/blogs/${id}/comments`, { content, parentComment });
}

export async function likeBlog(id: string) {
  return api.post(`/blogs/${id}/like`);
}

export async function bookmarkBlog(id: string) {
  return api.post(`/blogs/${id}/bookmark`);
}

export async function createBlog(payload: FormData) {
  return api.post<ApiResponse<BlogPost>>("/blogs", payload, { headers: { "Content-Type": "multipart/form-data" } });
}

export async function updateBlog(id: string, payload: FormData) {
  return api.put<ApiResponse<BlogPost>>(`/blogs/${id}`, payload, { headers: { "Content-Type": "multipart/form-data" } });
}

export async function removeBlog(id: string) {
  return api.delete(`/blogs/${id}`);
}

export async function uploadImage(file: File) {
  const formData = new FormData();
  formData.append("image", file);
  return api.post<ApiResponse<{ url: string }>>("/uploads/image", formData, { headers: { "Content-Type": "multipart/form-data" } });
}

export async function fetchDashboard() {
  return api.get<ApiResponse<DashboardPayload>>("/users/me/dashboard");
}

export async function fetchProfile(id: string) {
  return api.get<ApiResponse<UserPreview & { posts: number }>>(`/users/${id}`);
}

export async function updateProfile(payload: Partial<UserPreview> & { password?: string }) {
  return api.patch<ApiResponse<UserPreview>>("/users/me", payload);
}

export async function followUser(id: string) {
  return api.post(`/users/${id}/follow`);
}

export async function fetchAdminStats() {
  return api.get<ApiResponse<AdminStats>>("/admin/stats");
}

export async function fetchAdminUsers() {
  return api.get<ApiResponse<UserPreview[]>>("/admin/users");
}

export async function fetchAdminBlogs() {
  return api.get<ApiResponse<BlogPost[]>>("/admin/blogs");
}

export async function updateUserRole(id: string, role: "user" | "admin") {
  return api.patch(`/admin/users/${id}/role`, { role });
}

export async function removeUser(id: string) {
  return api.delete(`/admin/users/${id}`);
}

export async function removeAdminBlog(id: string) {
  return api.delete(`/admin/blogs/${id}`);
}

export async function uploadThumbnail(file: File) {
  return uploadImage(file);
}