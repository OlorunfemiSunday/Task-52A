# Blog API

A simple RESTful Blog API built with **Node.js**, **Express**, and **MongoDB** that demonstrates **User Management** (Sign Up, Login), **JWT authentication**, and **protected routes** for creating posts and comments.

## Purpose
- Learn the basics of structuring an Express API
- Practice user authentication with JWT and bcrypt
- Enforce protected routes so only authenticated users can create posts or comments

## Tech Stack
- **Node.js**, **Express**
- **MongoDB** with **Mongoose**
- **bcrypt** for password hashing
- **jsonwebtoken (JWT)** for authentication
- **dotenv** for environment configuration
- Dev: **nodemon**, **eslint**, **prettier**

## Project Structure
```
blog-api/
├─ README.md
├─ package.json
├─ .env.example
├─ .gitignore
├─ nodemon.json
├─ .eslintrc.json
├─ .prettierrc
└─ src/
   ├─ app.js
   ├─ server.js
   ├─ config/
   │  └─ db.js
   ├─ controllers/
   │  ├─ auth.controller.js
   │  ├─ post.controller.js
   │  └─ comment.controller.js
   ├─ middleware/
   │  ├─ auth.js
   │  └─ errorHandler.js
   ├─ models/
   │  ├─ User.js
   │  ├─ Post.js
   │  └─ Comment.js
   ├─ routes/
   │  ├─ auth.routes.js
   │  ├─ post.routes.js
   │  └─ comment.routes.js
   └─ utils/
      └─ generateToken.js
```

## Environment Variables
Copy `.env.example` to `.env` and fill in your values:
```
PORT=5000
NODE_ENV=development
MONGO_URI=mongodb://localhost:27017/blog_api
JWT_SECRET=your_super_secret_jwt_key
JWT_EXPIRES_IN=7d
```

## Installation

```bash
# 1) Clone your repo or unzip this folder
cd blog-api

# 2) Install dependencies
npm install express mongoose dotenv bcrypt jsonwebtoken
npm install -D nodemon eslint prettier

# 3) Create environment file
cp .env.example .env  # or copy manually on Windows

# 4) Start in dev mode
npm run dev

# 5) Or start in production mode
npm start
```

## NPM Scripts
- `npm run dev` — runs with nodemon (auto-restarts on file changes)
- `npm start` — runs with node
- `npm run lint` — run ESLint
- `npm run format` — format code with Prettier

## API Endpoints (v1)
Auth:
- `POST /api/v1/auth/register` — Sign Up (name, email, password)
- `POST /api/v1/auth/login` — Login (email, password) -> returns JWT
- `GET  /api/v1/auth/profile` — Get current user profile (Protected)

Posts (Protected):
- `POST /api/v1/posts` — Create a new post (title, content)

Comments (Protected):
- `POST /api/v1/posts/:postId/comments` — Add a comment to a post (text)

> Note: Only authenticated users (with a valid Bearer token) can access protected routes.

## Usage Notes
- Send tokens in the `Authorization` header as `Bearer <token>`.
- Passwords are hashed with bcrypt before saving.
- Controllers use `try/catch` for async error handling.
- Centralized error middleware returns clean JSON errors.

## GitHub Setup (quick guide)
```bash
# from project root
git init
git add .
git commit -m "feat: initial blog-api scaffold with auth and protected routes"
gh repo create blog-api --public --source=. --remote=origin --push   # If GitHub CLI installed
# OR manually create a repo named "blog-api" on GitHub, then:
git branch -M main
git remote add origin https://github.com/<your-username>/blog-api.git
git push -u origin main
```

## Testing with curl
```bash
# 1) Register
curl -X POST http://localhost:5000/api/v1/auth/register   -H "Content-Type: application/json"   -d '{"name":"Ada Lovelace","email":"ada@example.com","password":"pass1234"}'

# 2) Login
TOKEN=$(curl -s -X POST http://localhost:5000/api/v1/auth/login   -H "Content-Type: application/json"   -d '{"email":"ada@example.com","password":"pass1234"}' | jq -r .token)

# 3) Create Post
curl -X POST http://localhost:5000/api/v1/posts   -H "Content-Type: application/json"   -H "Authorization: Bearer $TOKEN"   -d '{"title":"Hello","content":"My first post"}'
```
