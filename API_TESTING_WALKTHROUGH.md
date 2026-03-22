# 🧪 Postman API Testing Walkthrough

Is guide mein hum poore API ko step-by-step test karenge. Har section ke liye detailed instructions di gayi hain.

**Prerequisites (Taiyari):**
1.  **Base URL:** Postman mein ek "Environment" banayein ya har URL ke aage `http://localhost:5000` likhein.
2.  **Tokens:** Login karne ke baad jo `token` milta hai, use "Authorization" tab mein use karna padega.

---

## 1. Authentication (Sabse Pehle) 🔐

### Step 1: Naya User Banayein (Sign Up)
*   **Method:** `POST`
*   **URL:** `http://localhost:5000/auth/signup`
*   **Body (JSON):**
    ```json
    {
      "username": "super_admin",
      "email": "admin@example.com",
      "password": "adminpass123",
      "role": "admin"
    }
    ```
    *(Note: Testing ke liye hum direct 'admin' bana rahe hain. Aap 'author' ya 'user' bhi bana sakte hain same tarike se).*

### Step 2: Login Karein & Token Le
*   **Method:** `POST`
*   **URL:** `http://localhost:5000/auth/login`
*   **Body (JSON):**
    ```json
    {
      "email": "admin@example.com",
      "password": "adminpass123"
    }
    ```
*   **Important:** Response mein jo `token` milega, use **COPY** kar lein. Iski zaroorat aage padegi.

### Step 3: Khud ki Profile Dekhein
*   **Method:** `GET`
*   **URL:** `http://localhost:5000/auth/me`
*   **Headers:**
    *   `Authorization`: `Bearer <COPIED_TOKEN_PASTE_HERE>`

---

## 2. Posts (Content Management) 📝

*Note: Post create karne ke liye 'author' ya 'admin' role wala token chahiye.*

### Step 4: Post Create Karein
*   **Method:** `POST`
*   **URL:** `http://localhost:5000/posts`
*   **Headers:** `Authorization`: `Bearer <TOKEN>`
*   **Body (Select 'form-data'):**
    *   Key: `title` | Value: `My Tech Blog`
    *   Key: `content` | Value: `This is a great post about Node.js.`
    *   Key: `categories` | Value: `Technology`
    *   Key: `tags` | Value: `coding, express`
    *   *(Optional)* Key: `images` | Value: [Select File] (Dropdown se 'Text' ki jagah 'File' select karein)

### Step 5: Saari Posts Dekhein (Public)
*   **Method:** `GET`
*   **URL:** `http://localhost:5000/posts`

### Step 6: Post Like Karein
1.  Pehle "Get All Posts" se kisi post ki `_id` copy karein (e.g., `65a123...`).
2.  **Method:** `PUT`
3.  **URL:** `http://localhost:5000/posts/<POST_ID_PASTE_HERE>/like`
4.  **Headers:** `Authorization`: `Bearer <TOKEN>`

---

## 3. Comments 💬

### Step 7: Comment Add Karein
*   **Method:** `POST`
*   **URL:** `http://localhost:5000/posts/<POST_ID>/comments`
*   **Headers:** `Authorization`: `Bearer <TOKEN>`
*   **Body (JSON):**
    ```json
    {
      "content": "Bahut badhiya post hai bhai! 🔥"
    }
    ```

---

## 4. Social & Users 👥

### Step 8: Kisi User ko Follow Karein
1.  Login response ya users list se kisi dusre user ki `_id` copy karein.
2.  **Method:** `PUT`
3.  **URL:** `http://localhost:5000/users/<TARGET_USER_ID>/follow`
4.  **Headers:** `Authorization`: `Bearer <TOKEN>`

### Step 9: User Profile Check Karein
*   **Method:** `GET`
*   **URL:** `http://localhost:5000/users/<USER_ID>`

---

## 5. Admin Dashboard 🛡️

*Requires: Token of a user with role='admin'*

### Step 10: Dashboard Stats
*   **Method:** `GET`
*   **URL:** `http://localhost:5000/admin/stats`
*   **Headers:** `Authorization`: `Bearer <ADMIN_TOKEN>`

### Step 11: Post Approve/Reject
*   **Method:** `PUT`
*   **URL:** `http://localhost:5000/admin/posts/<POST_ID>/status`
*   **Headers:** `Authorization`: `Bearer <ADMIN_TOKEN>`
*   **Body (JSON):**
    ```json
    {
      "status": "published"
    }
    ```
