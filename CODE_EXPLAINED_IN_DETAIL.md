# 🔍 Code Deep Dive (Line-by-Line Explanation)

Is file mein hum project ki **Main Files** ko ek-ek line karke samjhenge. Hum wahi "Restaurant" wala example dimaag mein rakhenge.

---

## 1. `server.js` (The Manager / Main Entry)
Ye file sabse pehle run hoti hai. Ye Restaurant ka shutter uthati hai.

```javascript
require('dotenv').config(); 
// 👆 Iska matlab: ".env" file mein jo secret passwords (jaise DB URL) hain, unhe load karo taaki hum use kar sakein.

const app = require('./src/app'); 
// 👆 Hamara pura Hotel (App) yahan import kiya gaya hai. "app.js" mein saari settings hain.

const connectDB = require('./src/config/db'); 
// 👆 Database (Fridge) connect karne wala tool import kiya.

const PORT = process.env.PORT || 5000; 
// 👆 Restaurant kis address par khulega? (Port 5000).

connectDB(); 
// 👆 Database se wire jodo. "Fridge chalu karo".

app.listen(PORT, () => { 
    console.log(`Server running on port ${PORT}`); 
}); 
// 👆 Dukaan khul gayi! Ab customers aa sakte hain. Console mein message aayega.
```

---

## 2. `src/config/db.js` (Store Room Connection)
MongoDB se connection banane ka code.

```javascript
const mongoose = require('mongoose');
// 👆 Mongoose wo tool hai jo Node.js ko MongoDB se baat karvata hai.

const connectDB = async () => {
// 👆 "async" isliye kyunki connection judne mein thoda time lagta hai.

    try {
        await mongoose.connect(process.env.MONGO_URI);
        // 👆 Koshish karo (try) connect karne ki using secret URL from .env file.
        
        console.log('MongoDB Connected...');
        // 👆 Agar jud gaya to ye print karo.
        
    } catch (err) {
        console.error('Database connection failed:', err.message);
        // 👆 Agar connection fail hua (catch), to error dikhao.
        
        process.exit(1); 
        // 👆 Aur server band kar do (Exit), kyunki bina DB ke hum kuch nahi kar sakte.
    }
};

module.exports = connectDB; 
// 👆 Is function ko export kiya taaki server.js isse use kar sake.
```

---

## 3. `src/models/User.js` (Recipe Book)
Ye batata hai ki "User" data kaisa dikhna chahiye.

```javascript
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs'); // 🔒 Password encrypt karne ke liye

const userSchema = new mongoose.Schema({
    username: {
        type: String,       // Naam text hona chahiye
        required: true,     // Zaroori hai
        unique: true        // Sabka alag hona chahiye
    },
    email: {
        type: String,
        required: true,
        unique: true
    },
    password: {
        type: String,
        required: true
    },
    role: {
        type: String,
        enum: ['user', 'author', 'admin'], // Sirf ye 3 roles valid hain
        default: 'user'                    // Agar kuch nahi bataya to 'user' banao
    }
    // ... baaki fields (profile, followers) etc.
}, {
    timestamps: true // Ye automatic 'createdAt' aur 'updatedAt' time save karega
});

// 🔒 Save karne se pehle Password ko Encrypt karo (Pre-save hook)
userSchema.pre('save', async function (next) {
    if (!this.isModified('password')) {
        next(); // Agar password change nahi hua to aage badho
    }
    // Password ko "Hash" (khichdi) bana do taaki koi padh na sake
    const salt = await bcrypt.genSalt(10);
    this.password = await bcrypt.hash(this.password, salt);
});

module.exports = mongoose.model('User', userSchema);
// 👆 Is recipe "User" naam ka thappa (stamp) laga kar export kar do.
```

---

## 4. `src/routes/authRoutes.js` (Waiter)
Ye rasta dikhata hai ki request kahan jayegi.

```javascript
const express = require('express');
const router = express.Router(); // 👆 Naya waiter hire kiya
const { signup, login } = require('../controllers/authController');
// 👆 Controllers (Chefs) ko bulaya "authController" se.

// 👇 Agar koi POST /signup kare, to 'signup' function chalao
router.post('/signup', signup);

// 👇 Agar koi POST /login kare, to 'login' function chalao
router.post('/login', login);

module.exports = router; 
// 👆 Waiter ko shift par bhej diya.
```

---

## 5. `src/controllers/authController.js` (Chef - Real Logic)
Asli kaam yahan hota hai (Data check karna, save karna).

**Signup Function:**
```javascript
exports.signup = async (req, res) => {
    try {
        // 1. Customer se data lo (Body se)
        const { username, email, password, role } = req.body;

        // 2. Check karo: Kya ye email pehle se hai?
        const userExists = await User.findOne({ email });
        if (userExists) {
            return res.status(400).json({ message: 'User already exists' });
        }

        // 3. Naya user banao (Database mein create karo)
        const user = await User.create({
            username,
            email,
            password, // (Model apne aap isse encrypt kar lega)
            role: role || 'user'
        });

        // 4. Success message aur Token wapas bhejo
        if (user) {
            res.status(201).json({
                _id: user._id,
                username: user.username,
                email: user.email,
                token: generateToken(user._id, user.role) // 🎟️ Secret Pass
            });
        }
    } catch (error) {
        res.status(500).json({ message: error.message }); // 🚨 Server Error
    }
};
```
---

Is tarah aapka pura code kaam karta hai. Har file ka ek specific kaam hai, bilkul factory assembly line ki tarah! 🏭
