Act as a Senior Backend Architect and Full Stack Developer with 10+ years of experience.

Build a production-ready Full Stack application that follows clean architecture, scalable folder structure, and industry best practices.

## Tech Stack

Backend:
- Node.js
- Express.js
- TypeScript
- PostgreSQL
- JWT Authentication
- bcrypt for password hashing
- express-validator
- Swagger API Documentation
- dotenv
- cors


Frontend:
- React.js
- Vite
- React Router
- Axios
- React Hook Form
- Context API
- Protected Routes
- Responsive UI using CSS or Bootstrap

## Project Structure

backend/
    src/
        config/
        controllers/
        middleware/
        routes/
        services/
        repositories/
        prisma/
        validators/
        utils/
        interfaces/
        types/
        docs/
        app.ts
        server.ts

frontend/
    src/
        api/
        components/
        context/
        hooks/
        layouts/
        pages/
        routes/
        services/
        styles/

## Features

Authentication
- User Registration
- Login
- JWT Authentication
- Refresh Token
- Password Hashing
- Role Based Authentication

Roles
- Admin
- User

Only Admin can:
- Create Products
- Update Products
- Delete Products

Users can:
- Register
- Login
- View Products

Product Module

Fields

id
name
description
price
quantity
createdAt
updatedAt

Implement

GET /api/v1/products

GET /api/v1/products/:id

POST /api/v1/products

PUT /api/v1/products/:id

DELETE /api/v1/products/:id

Authentication APIs

POST /api/v1/auth/register

POST /api/v1/auth/login

POST /api/v1/auth/refresh

GET /api/v1/auth/profile

Validation

Validate all inputs using express-validator.

Return proper HTTP status codes.

Error Handling

Create a global error handler.

Create custom error classes.

Standard API Response

{
    success: true,
    message: "",
    data: {}
}

Database

Use PostgreSQL with Prisma.

Create proper relationships.

Add seed file with

Admin

Email:
admin@example.com

Password:
Admin@123

and one normal user.

Swagger

Generate complete Swagger documentation.

Middleware

Authentication Middleware

Authorization Middleware

Validation Middleware

Logger Middleware

Security

Helmet

Rate Limiter

CORS

Environment Variables

Project should work using

npm install

npm run prisma:migrate

npm run prisma:seed

npm run dev

Frontend

Pages

Login

Register

Dashboard

Products

Create Product

Edit Product

Navbar

Profile

Features

JWT stored securely

Axios interceptors

Protected Routes

Role based UI

Show success and error toast messages

CRUD UI

Search Products

Responsive Design

README

Generate a professional README including

Installation

Environment Variables

API Endpoints

Folder Structure

How to Run

Swagger URL

Deployment

Docker

Create

Dockerfile

docker-compose.yml

Quality

Use SOLID principles

Repository Pattern

Service Layer

Reusable components

Clean code

TypeScript everywhere

Proper comments

Scalable architecture

Do not skip any file.

Generate the complete backend and frontend project with all source code, configuration files, Prisma schema, README, Swagger configuration, Docker files, and seed script.