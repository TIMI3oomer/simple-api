# 📚 Simple API — Users & Books

A small full-stack app: an **Express + MongoDB REST API** with a **React (Vite)** client that manages users and the books they own.

![Node.js](https://img.shields.io/badge/Node.js-339933?logo=nodedotjs&logoColor=white)
![Express](https://img.shields.io/badge/Express_5-000000?logo=express&logoColor=white)
![MongoDB](https://img.shields.io/badge/MongoDB-47A248?logo=mongodb&logoColor=white)
![React](https://img.shields.io/badge/React-20232A?logo=react&logoColor=61DAFB)
![Vite](https://img.shields.io/badge/Vite-646CFF?logo=vite&logoColor=white)

## ✨ Features

- Full CRUD for **users** and **books**
- One-to-many relation: a user owns many books (`owner` ref + Mongoose virtual `books`)
- `GET /users/:id/books` populates a user's library
- React client with forms and lists that talk to the API through a Vite dev proxy

## 🗂️ Project structure

```
backend/
  config/db.js          MongoDB connection (MONGO_URI)
  models/               User, Book (Mongoose schemas)
  controllers/          request handlers
  routes/               /users and /books routers
  server.js             app entry (PORT)
frontend/
  src/api/              fetch helpers (client, users, books)
  src/components/       UserForm, UserList, BookForm, BookList
```

## 🚀 Getting started

**Requirements:** Node 20+, MongoDB running locally (or an Atlas URI).

```bash
# 1) API
cd backend
npm install
npm run dev            # http://localhost:3000

# 2) Client (new terminal)
cd frontend
npm install
npm run dev            # http://localhost:5173
```

Optional environment variables for the API:

| Variable    | Default                                   |
|-------------|-------------------------------------------|
| `MONGO_URI` | `mongodb://localhost:27017/simple-api`    |
| `PORT`      | `3000`                                    |

## 🔌 API

| Method | Route              | Description                 |
|--------|--------------------|-----------------------------|
| GET    | `/users`           | List users                  |
| GET    | `/users/:id`       | Get one user                |
| GET    | `/users/:id/books` | Books owned by a user       |
| POST   | `/users`           | Create a user               |
| PUT    | `/users/:id`       | Update a user               |
| DELETE | `/users/:id`       | Delete a user               |
| GET    | `/books`           | List books                  |
| GET    | `/books/:id`       | Get one book                |
| POST   | `/books`           | Create a book (`owner` optional) |
| PUT    | `/books/:id`       | Update a book               |
| DELETE | `/books/:id`       | Delete a book               |

## 🧠 What I practiced

REST design, Mongoose relations and `populate`, partial updates with `$set` / `$unset`, and wiring a React client to an API.

## 🛣️ Next steps

- [ ] Input validation (zod / express-validator) and consistent error responses
- [ ] Auth (JWT) so users can only edit their own books
- [ ] Tests with Jest + Supertest
