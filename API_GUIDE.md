# Postman API Testing Guide 📮

Base URL: `http://localhost:5000`

## 1. Authentication 🔐

### Signup (User/Author)
- **Method:** `POST`
- **URL:** `{{base_url}}/auth/signup`
- **Body (JSON):**
  ```json
  {
    "username": "demoUser",
    "email": "user@example.com",
    "password": "password123",
    "role": "author" 
  }
  ```
  *(Note: Role can be `user`, `author`)*

### Login
- **Method:** `POST`
- **URL:** `{{base_url}}/auth/login`
- **Body (JSON):**
  ```json
  {
    "email": "user@example.com",
    "password": "password123"
  }
  ```
  **Response:** Copy the `token` from the response. You will need to add this to the Headers of protected routes as `Authorization: Bearer <your_token>`.

### Get Current Profile
- **Method:** `GET`
- **URL:** `{{base_url}}/auth/me`
- **Headers:** `Authorization: Bearer <token>`

---

## 2. Posts (Content) 📝

### Create Post (Author Only)
- **Method:** `POST`
- **URL:** `{{base_url}}/posts`
- **Headers:** `Authorization: Bearer <token>`
- **Body (Form-Data):**
  - `title`: "My First Amazing Blog Post"
  - `content`: "This is the content of the post..."
  - `categories`: "Technology" (or "LifeStyle", "Travel")
  - `tags`: "nodejs, api"
  - `images`: [Select Files] (Optional)

### Get All Posts (Public)
- **Method:** `GET`
- **URL:** `{{base_url}}/posts`
- **Query Params (Optional):**
  - `?search=blog`
  - `?sort=-views`
  - `?category=Technology`

### Get Trending Posts
- **Method:** `GET`
- **URL:** `{{base_url}}/posts/trending`

### Get Single Post
- **Method:** `GET`
- **URL:** `{{base_url}}/posts/my-first-amazing-blog-post` (uses slug)

### Get My Posts (Author Only)
- **Method:** `GET`
- **URL:** `{{base_url}}/posts/author/my-posts`
- **Headers:** `Authorization: Bearer <token>`

### Like/Unlike Post
- **Method:** `PUT`
- **URL:** `{{base_url}}/posts/<POST_ID>/like`
- **Headers:** `Authorization: Bearer <token>`

### Save/Unsave Post
- **Method:** `PUT`
- **URL:** `{{base_url}}/posts/<POST_ID>/save`
- **Headers:** `Authorization: Bearer <token>`

---

## 3. Comments 💬

### Add Comment
- **Method:** `POST`
- **URL:** `{{base_url}}/posts/<POST_ID>/comments`
- **Headers:** `Authorization: Bearer <token>`
- **Body (JSON):**
  ```json
  {
    "content": "Great post! Very helpful."
  }
  ```

### Get Comments for Post
- **Method:** `GET`
- **URL:** `{{base_url}}/posts/<POST_ID>/comments`

---

## 4. Social & Users 👥

### Follow User
- **Method:** `PUT`
- **URL:** `{{base_url}}/users/<USER_ID_TO_FOLLOW>/follow`
- **Headers:** `Authorization: Bearer <token>`

### Get User Profile
- **Method:** `GET`
- **URL:** `{{base_url}}/users/<USER_ID>`

---

## 5. Admin Dashboard 🛡️

### Get Dashboard Stats
- **Method:** `GET`
- **URL:** `{{base_url}}/admin/stats`
- **Headers:** `Authorization: Bearer <admin_token>`

### Approve/Reject Post
- **Method:** `PUT`
- **URL:** `{{base_url}}/admin/posts/<POST_ID>/status`
- **Headers:** `Authorization: Bearer <admin_token>`
- **Body (JSON):**
  ```json
  {
    "status": "published" 
  }
  ```
  *(Status can be `published` or `rejected`)*

### Get All Users
- **Method:** `GET`
- **URL:** `{{base_url}}/admin/users`
- **Headers:** `Authorization: Bearer <admin_token>`
