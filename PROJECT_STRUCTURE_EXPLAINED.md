# 🏰 Project Structure Explained (Beginner's Guide)

Namaste Vineet! 🙏
Aapne start se seekhne ki baat ki hai, isliye main aapko yeh pura project **"Ek Restaurant" (Hotel)** ke example se samjhaunga. Ye example coding mein bohot famous hai.

Imagine kijiye aapka pura Backend Project ek **Restaurant** hai:

---

## 1. Folder Structure (Restaurant ka Naqsha) 🗺️

Aaiye dekhte hain kaunsa folder kya kaam karta hai:

### 📂 Root Folders
*   `server.js`: **Restaurant ka Main Gate / Manager.**
    *   Jab bhi koi request aati hai, sabse pehle yahi receive hoti hai. Ye server ko start karta hai.
*   `package.json`: **Menu Card & Staff List.**
    *   Isme likha hota hai ki project ka naam kya hai, aur humne kaun-kaun se tools (libraries) use kiye hain (jaise express, mongoose, etc.).

### 📂 src (Kitchen & Staff Area)
Yahan saara asli kaam hota hai.

1.  **`config` (Store Room):**
    *   Yahan database (`db.js`) ki settings hoti hain. Jaise gas connection kahan se aa raha hai, waise hi database connection yahan set hota hai.

2.  **`models` (Recipe Book & Ingredients):**
    *   **Kya hai:** Ye batata hai ki data kaisa dikhega.
    *   **Example:** `User.js` model batata hai ki ek User ke paas `name`, `email`, aur `password` hona zaroori hai. Bina recipe ke khana nahi banta, waise hi bina Model ke data save nahi hota.

3.  **`routes` (Waiters / Menu Sections):**
    *   **Kya hai:** Ye customer (User/Frontend) se order lete hain aur sahi Chef (Controller) tak pahunchate hain.
    *   **Example:** Agar customer bola "Mujhe Login karna hai", to `authRoutes.js` (Waiter) us order ko `authController.js` (Chef) ke paas le jayega.

4.  **`controllers` (Chefs / Bawarchi):**
    *   **Kya hai:** Ye asli cooking karte hain (Logic likhte hain).
    *   **Example:** `authController.js` check karega ki password sahi hai ya nahi, aur fir response dega "Login Success".

---

## 2. Code Flow (Ek Order ki Kahani) 🍲

Samjhiye aapne Postman se **Login** ka button dabaya. Piche kya hua?

### Step 1: Request Aayi (Customer Aaya)
*   **Aap:** Postman se `POST /auth/login` bheja.
*   **Server (`server.js`):** Ne request suni aur dekha ki ye `/auth` wali line mein hai. Usne request ko `app.js` ke through `authRoutes` ko bhej diya.

### Step 2: Route ne Rasta Dikhaya (Waiter)
*   **File:** `src/routes/authRoutes.js`
*   **Hua kya:** Is file mein likha hai:
    ```javascript
    router.post('/login', login);
    ```
    Iska matlab: "Agar koi `/login` par aaye, to use `login` wale Chef (Controller) ke paas bhej do."

### Step 3: Controller ne Logic Lagaya (Chef Cooking)
*   **File:** `src/controllers/authController.js`
*   **Hua kya:**
    1.  Chef ne dekha: `email` aur `password` aaye hain?
    2.  Chef ne **User Model** (`models/User.js`) se pucha: "Kya ye email database mein hai?"
    3.  Agar haan, to Password match kiya.
    4.  Sab sahi hone par ek secret **Token** banaya.

### Step 4: Response Bheja (Khana Serve Hua)
*   **Controller:** Ne `res.json({ token: ... })` bhej diya.
*   **Aap (Postman):** Apko screen par "Success" aur Token dikh gaya.

---

## 3. Summary (Short Mein)

| Component | Analogy | Kaam (Function) |
| :--- | :--- | :--- |
| **Database (MongoDB)** | Fridge/Store | Jahan saara data (samaan) rakha hai. |
| **Model** | Recipe Book | Rule ki data kaisa hona chahiye. |
| **Controller** | Chef | Main logic (check karna, save karna, process karna). |
| **Route** | Waiter | Request lena aur sahi Controller tak pahunchana. |
| **Server** | Manager | Sabko manage karna aur dukaan kholna. |

Is file ko padh kar aapko pura flow samajh aa jayega! 🚀
