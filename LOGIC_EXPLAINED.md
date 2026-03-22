# 🧠 Logic Behind the Features (Views, Likes, Followers)

Vineet, aapne pucha ki **Views, Likes, aur Followers** ka logic kaise kaam kar raha hai. Yeh rahi uski simple explanation:

---

## 1. Views Logic (Kaise Badhte Hain?) 👁️
**File:** `src/controllers/postController.js` -> `getPost` function.

**Logic:**
Jab bhi koi user kisi **Single Post** ko open karta hai (`GET /posts/:slug`), hum chupke se database mein us post ka `views` counter +1 kar dete hain.

**Code:**
```javascript
// Post dhundo
const post = await Post.findOne({ slug: req.params.slug });

// Views badhao
post.views += 1; 

// Save kardo
await post.save();
```
*Simple Maths: Har click par `views = views + 1`.*

---

## 2. Likes / Unlikes Logic (Toggle System) ❤️
**File:** `src/controllers/postController.js` -> `likePost` function.

**Logic:**
Hum check karte hain: **"Kya is user ne pehle se like kiya hai?"**
*   **Case A (Pehle se Like hai):** To hum Like hata dete hain (**Unlike**).
*   **Case B (Naya hai):** To hum Like list mein uska ID add kar dete hain (**Like**).

**Code (Samajhne ke liye):**
```javascript
if (post.likes.includes(currentUser.id)) {
    // Agar list mein naam hai -> Hata do (Unlike)
    post.likes.pull(currentUser.id);
} else {
    // Agar list mein naam nahi hai -> Jod do (Like)
    post.likes.push(currentUser.id);
}
```

---

## 3. Followers Logic (Mutual Connection) 🤝
**File:** `src/controllers/userController.js` -> `followUser` function.

**Logic:**
Jab `User A` ne `User B` ko follow kiya, to **Do (2) jagah** change hota hai:
1.  **User B** ki `followers` list mein -> **User A** ka naam judega.
2.  **User A** ki `following` list mein -> **User B** ka naam judega.

(Agar pehle se follow kar raha tha, to dono jagah se naam hat jayega - **Unfollow**).

---

## 4. Reputation (Izahat) 🌟
Aapne "Reputation" ka pucha. Abhi code mein **"Reputation" naam ka koi alag field nahi hai**.

Magar, asli duniya mein **Reputation** inhi cheezon se banti hai:
*   Jiske paas zyada **Followers** hain.
*   Jiski Posts par zyada **Likes** hain.
*   Jiski Posts par zyada **Views** hain.

API mein `getTrending` function yahi dekhta hai (Likes aur Views) taaki best posts dikha sake.

---

### Summary Table

| Feature | Action | Backend par kya hota hai? |
| :--- | :--- | :--- |
| **View** | Page Open | `views + 1`. Koi check nahi ki kisne dekha. |
| **Like** | Button Click | Agar ID list mein hai to Hatao, nahi hai to Lagao. |
| **Follow** | Follow Click | Target ke `Followers` mein aap, aur aapke `Following` mein wo judte hain. |

Aapka pura social network inhi simple logics par chalta hai! 🚀
