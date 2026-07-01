# Aether - Full Stack Product Management System

Aether is a production-ready, full-stack product management system featuring strict role-based access controls, JWT-based user authentication (with silent access/refresh token rotation), real-time search, and a gorgeous glassmorphic dark-theme user interface.

## Tech Stack

### Backend
- **Node.js** & **Express.js** with **TypeScript**
- **PostgreSQL** as the primary relational database
- **Prisma ORM** for database mapping, migrations, and seeding
- **JWT (JSON Web Tokens)** for session authentication (Access token in-memory, Refresh token in secure `HttpOnly` cookie)
- **bcrypt** for password hashing
- **express-validator** for schema and input validations
- **Helmet**, **CORS**, and **Express-Rate-Limit** for security hardening
- **Swagger UI** for complete, interactive API documentation

### Frontend
- **React.js** (built with **Vite** and **TypeScript**)
- **React Router v6** for client-side routing
- **Axios** with request/response interceptors (supporting automated 401 token refresh queueing)
- **React Hook Form** for validated form submissions
- **Context API** for global Authentication and Toast Notification state management
- **Lucide React** for modern vector icons
- Custom **Vanilla CSS** design featuring custom scrollbars, animations, gradients, and a sleek dark mode layout.

---

## Folder Structure

```text
├── backend/                  # Backend Express Service
│   ├── src/
│   │   ├── config/           # DB Client & Env settings
│   │   ├── controllers/      # REST API Route controllers
│   │   ├── docs/             # Swagger setup
│   │   ├── middleware/       # Logger, Auth, Roles, Error & Validators
│   │   ├── prisma/           # Database schema & seeding
│   │   ├── repositories/     # Data Access layer (Prisma queries)
│   │   ├── routes/           # REST endpoints definition
│   │   ├── services/         # Business logic layer
│   │   ├── types/            # TS Request declaration expansions
│   │   ├── utils/            # Custom application errors
│   │   ├── validators/       # Input validation schemas
│   │   ├── app.ts            # Application setup
│   │   └── server.ts         # Bootstrapper listener
│   ├── Dockerfile
│   └── package.json
│
├── frontend/                 # Frontend React Application
│   ├── src/
│   │   ├── api/              # Axios Client & Interceptors
│   │   ├── components/       # Route guards, Navbars, and Forms
│   │   ├── context/          # Toast & Auth global contexts
│   │   ├── layouts/          # Main layouts wrappers
│   │   ├── pages/            # View pages (Login, Register, Dashboard, Products, Profile)
│   │   ├── routes/           # Client route trees
│   │   └── styles/           # Styling design system (index.css)
│   ├── index.html
│   ├── Dockerfile
│   └── package.json
│
├── docker-compose.yml        # Orchestrates Postgres, Backend, and Frontend
├── package.json              # Root script manager to install and run concurrently
└── .env                      # Global environment configurations
```

---

## Getting Started

You can run Aether either using **Docker Compose** (recommended for production/portability) or **Locally** (for development).

### Method 1: Running with Docker Compose (Single Command)

Ensure you have Docker and Docker Compose installed.

1. Clone the repository and navigate to the root directory.
2. Run the build and start command:
   ```bash
   docker-compose up --build
   ```
3. Once running:
   - **Frontend App**: Access at [http://localhost:3000](http://localhost:3000)
   - **Backend API**: Running at [http://localhost:5000](http://localhost:5000)
   - **Swagger Docs**: View at [http://localhost:5000/api-docs](http://localhost:5000/api-docs)

*Note: Migrations and database seeding are automatically executed inside the backend container initialization.*

---

### Method 2: Running Locally (Development)

Ensure you have Node.js (v18+ recommended) and a running PostgreSQL instance.

1. **Configure Environment Variables**:
   - The project contains a global `.env` file at the root. Make sure your local `DATABASE_URL` is configured correctly, for example:
     ```env
     DATABASE_URL="postgresql://postgres:postgres@localhost:5432/product_management?schema=public"
     ```
2. **Install All Dependencies**:
   - Run the install script from the **root directory**. The package script will automatically install both frontend and backend modules:
     ```bash
     npm install
     ```
3. **Run Database Migrations & Seeding**:
   - Push the Prisma schema and run migrations:
     ```bash
     npm run prisma:migrate
     ```
   - Seed the database with default users and products:
     ```bash
     npm run prisma:seed
     ```
4. **Launch Application**:
   - Start both the Express server and Vite dev server concurrently in dev mode:
     ```bash
     npm run dev
     ```
   - Access the React UI at [http://localhost:3000](http://localhost:3000).

---

## Seed Credentials

When you seed the database (`npm run prisma:seed` or running via docker-compose), the following test credentials are provided:

### 1. Administrator Account (Full CRUD Privileges)
- **Email**: `admin@example.com`
- **Password**: `Admin@123`
- **Permissions**: Can View, Search, Create, Edit, and Delete Products.

### 2. Standard User Account (Read-Only Privileges)
- **Email**: `user@example.com`
- **Password**: `User@123`
- **Permissions**: Can View and Search Products. CRUD actions are blocked in the UI and rejected on the API endpoints.

*Note: You can also register custom accounts with either role using the Register screen!*

---

## API Endpoints Spec

Prefix all endpoint requests with `/api/v1`.

### Authentication
- `POST /auth/register` - Create user. Response sends Access Token in body and Refresh Token in cookie.
- `POST /auth/login` - Verify user. Response sends Access Token in body and Refresh Token in cookie.
- `POST /auth/refresh` - Request new Access Token using active Refresh Token cookie.
- `POST /auth/logout` - Invalidate session, clear active DB refresh token and cookies.
- `GET /auth/profile` - Retrieve authenticated user info. [Requires Bearer JWT]

### Products
- `GET /products` - Retrieve list of products. Supports optional query `?search=xyz`. [Requires Bearer JWT]
- `GET /products/:id` - Retrieve single product details. [Requires Bearer JWT]
- `POST /products` - Create new product. [Requires Bearer JWT, ADMIN role]
- `PUT /products/:id` - Update existing product specifications. [Requires Bearer JWT, ADMIN role]
- `DELETE /products/:id` - Permanently remove a product record. [Requires Bearer JWT, ADMIN role]
