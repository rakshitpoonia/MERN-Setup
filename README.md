# MERN Stack Setup Guide (Backend + Frontend)

This document explains how to set up a **MERN backend** and a **Vite + React frontend** in a clear, step-by-step manner.
All commands are copyable, and links are clickable.

---

## 🔧 Backend Setup (Node.js + Express + MongoDB)

### 1️⃣ Initialize Node Project

Run the following command inside the backend folder:

```bash
npm init
```

After initialization, open `package.json` and add:

```json
"type": "module"
```

This enables ES module syntax (`import` / `export`).

---

### 2️⃣ Install Core Dependencies

```bash
npm install express mongoose bcrypt jsonwebtoken cors dotenv
```

Additional dependencies:

```bash
npm install nodemailer mailgen
npm install express-validator
```

---

### 3️⃣ Setup Nodemon (Auto Restart Server)

📎 Reference: https://www.npmjs.com/package/nodemon

Install nodemon as a development dependency:

```bash
npm install --save-dev nodemon
```

Update the `scripts` section in `package.json`:

```json
"scripts": {
  "dev": "nodemon src/index.js",
  "start": "node src/index.js"
}
```

---

### 4️⃣ Setup Environment Variables (dotenv)

📎 Reference: https://www.npmjs.com/package/dotenv

Install dotenv:

```bash
npm install dotenv
```

Configure dotenv in `src/index.js` as per the official documentation to load environment variables securely.

---

### 5️⃣ Setup Express Server

Install Express (if not already installed):

```bash
npm install express
```

📎 References:

- https://expressjs.com/
- Express GitHub repository

Use environment variables (for example `PORT`) to start the server securely.

---

### 6️⃣ Setup CORS

📎 Reference: https://www.npmjs.com/package/cors

Install CORS:

```bash
npm install cors
```

CORS configuration is done inside `app.js`.

---

### 7️⃣ Database Connection (MongoDB + Mongoose)

Install mongoose:

```bash
npm install mongoose
```

Database connection logic is placed in:

```text
src/db/index.js
```

- A connection function is defined and exported from this file.
- This function is imported and called in `src/index.js`, which is the main server entry point.
- This separation keeps database logic clean and maintainable.

Setup MongoDB Atlas, obtain the connection URI, and store it in the environment file as `MONGO_URI`.

---

### 8️⃣ Password Hashing & Authentication

Install bcrypt and JWT:

```bash
npm install bcrypt
npm install jsonwebtoken
```

These are used for password hashing and authentication tokens.

---

### 9️⃣ Input Validation (express-validator)

Install express-validator:

```bash
npm install express-validator
```

A `validators` folder is used for input validation.

- `validators/index.js` contains reusable validation logic
- Used to validate inputs such as email, username, password
- Rules can be modified based on project needs

---

### 🔹 Utility Files (Notes)

- **api-error.js**  
  Reusable structure for sending API error responses with consistent messages and status codes.

- **api-response.js**  
  Reusable structure for sending successful API responses in a unified format.

- **async-handler.js**  
  This utility acts as a wrapper for asynchronous route handlers and controller functions.  
  It automatically catches errors in async functions and passes them to the next middleware, eliminating the need to write `try-catch` blocks repeatedly.

---

### 10️⃣ Code Formatting with Prettier (Optional)

⚠️ **Optional – Recommended for Team Projects**

Prettier helps maintain consistent formatting across the codebase, especially useful in group projects.

📎 Reference: https://prettier.io/docs/install

Install Prettier:

```bash
npm install --save-dev --save-exact prettier
```

Format all files:

```bash
npx prettier . --write
```

Create:

- `.prettierrc` → for custom formatting rules
- `.prettierignore` → to exclude files/folders like `node_modules` and `.env`

---

### 11️⃣ Git Setup

Initialize Git in the backend folder:

```bash
git init
```

Create a `.gitignore` file in the root directory to avoid tracking unnecessary or sensitive files.

---

### 📄 Sample `.env` File (Reference)

```env
PORT=8000

MONGO_URI=your_mongodb_uri

# frontend url (e.g., http://localhost:3000, https://myapp.com)
CORS_ORIGIN=*

# JWT variables
ACCESS_TOKEN_SECRET=your_access_token_secret
ACCESS_TOKEN_EXPIRY=1d

REFRESH_TOKEN_SECRET=your_refresh_token_secret
REFRESH_TOKEN_EXPIRY=10d

# nodemailer variables
MAILTRAP_SMTP_HOST=
MAILTRAP_SMTP_PORT=2525
MAILTRAP_SMTP_USER=
MAILTRAP_SMTP_PASS=

FORGOT_PASSWORD_REDIRECT_URL=http://localhost:3000/forgot-password
```

⚠️ Never commit `.env` files to Git.

---

## 🎨 Frontend Setup (Vite + React + Tailwind CSS)

### 1️⃣ Setup Vite + React

Create a Vite project:

```bash
npm create vite@latest
```

Navigate into the frontend folder and install dependencies:

```bash
npm install
```

---

### 2️⃣ Setup Tailwind CSS

📎 Reference: https://tailwindcss.com/docs/installation/using-vite

Install Tailwind:

```bash
npm install tailwindcss @tailwindcss/vite
```

Update `vite.config.js`:

```js
import { defineConfig } from "vite";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  plugins: [tailwindcss()],
});
```

Update `src/index.css`:

```css
@import "tailwindcss";
```

---

## ✅ Setup Complete

You now have:

- A structured MERN backend
- Secure environment configuration
- Clean utility abstractions
- A modern Vite + React + Tailwind frontend

Happy coding 🚀
