# Modern Blog Platform API 🚀

Ye ek production-ready Blog Platform Backend hai jo Node.js, Express, aur MongoDB se bana hai.

## 🌟 Features

- **Authentication**: JWT Based Auth, Roles (Admin, Author, User)
- **Content**: Create, Read, Update, Delete Posts & Comments
- **Social**: Follow/Unfollow User, Save Posts, Like Posts
- **Discovery**: Search, Filters, Trending Posts (Most Viewed/Liked)
- **Admin**: Dashboard Analytics, Content Moderation (Approve/Reject)
- **Security**: Password Hashing, Role-based Access Control

## 🛠️ Setup Guide

1.  **Install Dependencies**:
    ```bash
    npm install
    ```

2.  **Environment Setup**:
    Verify `.env` file:
    ```env
    PORT=5000
    MONGO_URI=mongodb://localhost:27017/modern_blog
    JWT_SECRET=supersecretkey123
    ```

3.  **Run Server**:
    ```bash
    npm run dev
    # OR
    npm start
    ```

## 🛣️ API Endpoints Summary

### Auth
- `POST /auth/signup` - Register user
- `POST /auth/login` - Login & Get Token

### Posts
- `GET /posts` - Get all posts (Query: `?search=xyz&category=tech&sort=-views`)
- `GET /posts/trending` - Get top trending posts
- `GET /posts/:slug` - Read single post
- `POST /posts` - Create Post (Author Only, Form-data for images)
- `PUT /posts/:id/like` - Like/Unlike Post

### Users
- `PUT /users/:id/follow` - Follow/Unfollow Author
- `GET /users/:id` - Get User Profile

### Admin
- `GET /admin/stats` - Analytics Dashboard
- `PUT /admin/posts/:id/status` - Approve/Reject Posts

## 📂 Project Structure
- `src/models`: Database Schemas (User, Post, Comment)
- `src/controllers`: Business Logic
- `src/routes`: API Route Definitions
- `src/middlewares`: Auth & Role Checks

## ⚠️ Troubleshooting (Windows PowerShell)

Agar aapko `nodemon` run karte waqt **"running scripts is disabled on this system"** ka error aaye, to PowerShell mein ye command run karein:

```powershell
Set-ExecutionPolicy RemoteSigned -Scope CurrentUser
```

Yeh command scripts run karne ki permission de dega.

