# Simple API

A small full-stack project for learning how to build a backend API, connect it to a React frontend, and store related data in MongoDB.

## What This Project Covers

- Building REST APIs with Node.js, Express, and Mongoose
- Connecting the backend to MongoDB
- Creating React components that call API endpoints
- Managing relationships between users and books
- Displaying related data in the frontend

## Project Structure

- `backend/` - Express server, controllers, models, routes, and database connection
- `forntend/` - React app built with Vite

## Data Relationship

- A user can own many books
- Each book belongs to one user through the `owner` field
- The `User` model also exposes a virtual `books` relationship so user books can be populated from MongoDB

## Tech Stack

- Backend: Node.js, Express, Mongoose
- Frontend: React, Vite
- Database: MongoDB

## Setup

### 1. Start MongoDB

Make sure MongoDB is running locally on:

- `mongodb://localhost:27017/simple-api`

### 2. Start the backend

```bash
cd backend
npm install
npm run dev
```

The API runs on `http://localhost:3000`.

### 3. Start the frontend

```bash
cd forntend
npm install
npm run dev
```

The frontend uses Vite and proxies API requests to the backend.

## API Routes

### Users

- `GET /users` - get all users
- `GET /users/:id` - get one user by id
- `GET /users/:id/books` - get all books owned by a user
- `POST /users` - create a user
- `PUT /users/:id` - update a user
- `DELETE /users/:id` - delete a user

### Books

- `GET /books` - get all books
- `GET /books/:id` - get one book by id
- `POST /books` - create a book
- `PUT /books/:id` - update a book
- `DELETE /books/:id` - delete a book

## Notes

- The frontend folder is spelled `forntend` in this project.
- The React app talks to the backend through the Vite proxy configured for `/users` and `/books`.
- User and book forms are designed to support creating, editing, assigning, and viewing related data.

