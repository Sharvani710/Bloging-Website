# Inkspire Blog Platform

Inkspire is a full-stack blogging platform built with React, Tailwind CSS, Node.js, Express, and MongoDB. It includes JWT auth, post CRUD, comments, likes, bookmarks, profiles, admin tools, dark mode, markdown support, and a rich text editor.

## Tech Stack

- Frontend: React.js, Vite, Tailwind CSS, React Router, React Query, React Quill, React Hot Toast, Framer Motion
- Backend: Node.js, Express.js, MongoDB, Mongoose, JWT, bcryptjs, multer, zod

## Project Structure

- `client/` - React frontend
- `server/` - Express API
- `.env.example` - shared environment variable template

## Setup

### 1. Install dependencies

```bash
npm install
```

### 2. Configure environment variables

Copy `.env.example` to `.env` in the project root and update the values.

Required variables:

- `MONGODB_URI` - MongoDB connection string
- `JWT_SECRET` - secret used to sign tokens
- `CLIENT_URL` - frontend URL, usually `http://localhost:5173`
- `API_PORT` - backend port, usually `5000`
- `VITE_API_URL` - frontend API base URL, usually `http://localhost:5000/api`

### 3. Start MongoDB

Make sure MongoDB is running locally or provide a MongoDB Atlas connection string in `MONGODB_URI`.

### 4. Run the app

```bash
npm run dev
```

Frontend: `http://localhost:5173`

Backend: `http://localhost:5000`

### 5. Build for production

```bash
npm run build
```

## Scripts

- `npm run dev` - start client and server together
- `npm run build` - build both workspaces
- `npm run start` - start the backend from the compiled `dist/` folder

## Features

- JWT signup/login
- Create, edit, delete, and browse blog posts
- Categories, tags, search, filters, and pagination
- Likes, comments, bookmarks, and follows
- User dashboard and profile management
- Admin dashboard for users and blogs
- Dark mode, responsive navigation, hero section, skeleton loaders, and toasts
- Rich text editor with markdown support
- SEO-friendly slugs, reading time, latest/trending sections
- Image upload for thumbnails

## API Documentation

Base URL: `http://localhost:5000/api`

### Auth

- `POST /auth/register`
- `POST /auth/login`
- `GET /auth/me`

### Blogs

- `GET /blogs`
- `GET /blogs/trending`
- `GET /blogs/latest`
- `GET /blogs/:slug`
- `GET /blogs/:slug/related`
- `POST /blogs`
- `PUT /blogs/:id`
- `DELETE /blogs/:id`
- `POST /blogs/:id/like`
- `POST /blogs/:id/bookmark`
- `GET /blogs/:id/comments`
- `POST /blogs/:id/comments`

### Users

- `GET /users/me/dashboard`
- `PATCH /users/me`
- `GET /users/:id`
- `POST /users/:id/follow`

### Admin

- `GET /admin/stats`
- `GET /admin/users`
- `GET /admin/blogs`
- `PATCH /admin/users/:id/role`
- `DELETE /admin/users/:id`
- `DELETE /admin/blogs/:id`

### Uploads

- `POST /uploads/image`

## MongoDB Setup

Use a local MongoDB server or MongoDB Atlas.

Example local URI:

```bash
MONGODB_URI=mongodb://127.0.0.1:27017/blogging_website
```

If you use Atlas, paste the full connection string into `MONGODB_URI`.

## Notes

- The backend stores uploaded images under `server/uploads/`.
- The frontend reads the API base URL from `VITE_API_URL`.
- Admin routes require a user with `role: admin`.