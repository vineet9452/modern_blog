# 🧑‍🤝‍🧑 Dummy Data for Postman (5 Authors & 25 Posts)

Yahan 5 alag-alag Authors aur unke liye 5-5 Posts ka data hai.

**Kaise Use Karein:**
1.  Pehle **Author 1** ka SignUp karein.
2.  Login karke uska `Token` le lein.
3.  Us Token ko use karke **Author 1** ki 5 posts create karein.
4.  Yehi process Author 2, 3, 4, 5 ke liye repeat karein.

---

## 👤 Author 1: Rahul Sharma (Tech Blogger)

### **Step 1: SignUp**
**Endpoint:** `POST` `/auth/signup`
```json
{
  "username": "rahul_tech",
  "email": "rahul@example.com",
  "password": "pass123",
  "role": "author"
}
```

### **Step 2: Create Posts** (Use Rahul's Token)
**Endpoint:** `POST` `/posts`

**Post 1**
```json
{
  "title": "Introduction to Node.js",
  "content": "Node.js is a runtime environment for executing JavaScript server-side...",
  "categories": "Technology",
  "tags": "nodejs, javascript"
}
```
**Post 2**
```json
{
  "title": "Top 10 VS Code Extensions",
  "content": "Here are the best extensions for developers: Prettier, ESLint...",
  "categories": "Technology",
  "tags": "vscode, tools"
}
```
**Post 3**
```json
{
  "title": "Understanding Express Middleware",
  "content": "Middleware functions are functions that have access to the request object...",
  "categories": "Coding",
  "tags": "express, backend"
}
```
**Post 4**
```json
{
  "title": "MongoDB vs SQL",
  "content": "Comparing NoSQL databases like MongoDB with traditional SQL databases...",
  "categories": "Database",
  "tags": "mongodb, sql"
}
```
**Post 5**
```json
{
  "title": "Async/Await in JavaScript",
  "content": "Async/await makes promises easier to write...",
  "categories": "Technology",
  "tags": "javascript, async"
}
```

---

## 👤 Author 2: Sneha Gupta (Travel Vlogger)

### **Step 1: SignUp**
**Endpoint:** `POST` `/auth/signup`
```json
{
  "username": "sneha_travels",
  "email": "sneha@example.com",
  "password": "pass123",
  "role": "author"
}
```

### **Step 2: Create Posts** (Use Sneha's Token)
**Endpoint:** `POST` `/posts`

**Post 1**
```json
{
  "title": "My Trip to Goa",
  "content": "Goa is a state in western India with coastlines stretching along the Arabian Sea...",
  "categories": "Travel",
  "tags": "goa, india"
}
```
**Post 2**
```json
{
  "title": "Hidden Gems in Manali",
  "content": "Manali is a high-altitude Himalayan resort town in India's northern Himachal Pradesh...",
  "categories": "Travel",
  "tags": "manali, mountains"
}
```
**Post 3**
```json
{
  "title": "Street Food of Mumbai",
  "content": "Vada Pav, Pav Bhaji, and Bhel Puri are must-try dishes...",
  "categories": "Food",
  "tags": "mumbai, food"
}
```
**Post 4**
```json
{
  "title": "Solo Travel Tips for Women",
  "content": "Safety first! Always share your location with family...",
  "categories": "Travel",
  "tags": "tips, safety"
}
```
**Post 5**
```json
{
  "title": "Backpacking in Europe",
  "content": "How to travel across Europe on a budget...",
  "categories": "Travel",
  "tags": "europe, budget"
}
```

---

## 👤 Author 3: Vikram Singh (Fitness Coach)

### **Step 1: SignUp**
**Endpoint:** `POST` `/auth/signup`
```json
{
  "username": "vikram_fit",
  "email": "vikram@example.com",
  "password": "pass123",
  "role": "author"
}
```

### **Step 2: Create Posts** (Use Vikram's Token)
**Endpoint:** `POST` `/posts`

**Post 1**
```json
{
  "title": "5 Minute Home Workout",
  "content": "You don't need a gym to stay fit. Try these exercises...",
  "categories": "Fitness",
  "tags": "workout, home"
}
```
**Post 2**
```json
{
  "title": "Benefits of Yoga",
  "content": "Yoga improves flexibility and reduces stress...",
  "categories": "Wellness",
  "tags": "yoga, health"
}
```
**Post 3**
```json
{
  "title": "Healthy Diet Plan",
  "content": "A balanced diet explains the importance of proteins and carbs...",
  "categories": "Health",
  "tags": "diet, food"
}
```
**Post 4**
```json
{
  "title": "Cardio vs Weight Training",
  "content": "Which one is better for weight loss?",
  "categories": "Fitness",
  "tags": "cardio, gym"
}
```
**Post 5**
```json
{
  "title": "Importance of Sleep",
  "content": "Sleep is crucial for muscle recovery...",
  "categories": "Health",
  "tags": "sleep, recovery"
}
```

---

## 👤 Author 4: Anjali Mehta (Food & Recipes)

### **Step 1: SignUp**
**Endpoint:** `POST` `/auth/signup`
```json
{
  "username": "anjali_cooks",
  "email": "anjali@example.com",
  "password": "pass123",
  "role": "author"
}
```

### **Step 2: Create Posts** (Use Anjali's Token)
**Endpoint:** `POST` `/posts`

**Post 1**
```json
{
  "title": "Classic Butter Chicken Recipe",
  "content": "A rich and creamy tomato-based curry...",
  "categories": "Food",
  "tags": "recipe, chicken"
}
```
**Post 2**
```json
{
  "title": "Vegan Chocolate Cake",
  "content": "Delicious cake without eggs or dairy...",
  "categories": "Food",
  "tags": "vegan, dessert"
}
```
**Post 3**
```json
{
  "title": "Indian Spices Guide",
  "content": "Understanding Turmeric, Cumin, and Coriander...",
  "categories": "Food",
  "tags": "spices, cooking"
}
```
**Post 4**
```json
{
  "title": "Quick Breakfast Ideas",
  "content": "Oats, Pancakes, and Smoothies for busy mornings...",
  "categories": "Food",
  "tags": "breakfast, quick"
}
```
**Post 5**
```json
{
  "title": "Making Perfect Rice",
  "content": "Tips to get fluffy basmati rice every time...",
  "categories": "Food",
  "tags": "cooking, basics"
}
```

---

## 👤 Author 5: Karan Patel (Finance & Crypto)

### **Step 1: SignUp**
**Endpoint:** `POST` `/auth/signup`
```json
{
  "username": "karan_crypto",
  "email": "karan@example.com",
  "password": "pass123",
  "role": "author"
}
```

### **Step 2: Create Posts** (Use Karan's Token)
**Endpoint:** `POST` `/posts`

**Post 1**
```json
{
  "title": "Bitcoin for Beginners",
  "content": "What is Bitcoin and how does blockchain work?",
  "categories": "Finance",
  "tags": "crypto, bitcoin"
}
```
**Post 2**
```json
{
  "title": "Stock Market Basics",
  "content": "How to start investing in the stock market...",
  "categories": "Finance",
  "tags": "stocks, investing"
}
```
**Post 3**
```json
{
  "title": "Saving vs Investing",
  "content": "Why keeping money in the bank is not enough...",
  "categories": "Finance",
  "tags": "money, tips"
}
```
**Post 4**
```json
{
  "title": "Understanding Taxes",
  "content": "A simple guide to income tax filing...",
  "categories": "Finance",
  "tags": "tax, money"
}
```
**Post 5**
```json
{
  "title": "Passive Income Ideas",
  "content": "How to make money while you sleep...",
  "categories": "Finance",
  "tags": "income, business"
}
```
