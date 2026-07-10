# JobTrack — Job Application Management Platform

A full-stack MERN web application to track and manage internship and job applications in one place. Built to solve the real problem of losing track of applications across multiple job portals.

## Live Demo
_Coming soon_

## Features
- JWT-based authentication — register, login, auto logout on token expiry
- Add, edit, delete job applications
- Track status across the full pipeline: Saved → Applied → Online Assessment → Interview → Rejected / Selected
- Search by company name, role, or location
- Filter applications by status in one click
- Dashboard with live stats and a status distribution chart
- Notes section for each application to track interview rounds, contacts, prep material
- Fully responsive across desktop and mobile

## Tech Stack

| Layer      | Technology                                      |
|------------|-------------------------------------------------|
| Frontend   | React 18, React Router v6, Axios, Recharts, Lucide React |
| Backend    | Node.js, Express.js                             |
| Database   | MongoDB, Mongoose ODM                           |
| Auth       | JWT (JSON Web Tokens), bcrypt password hashing  |

## Architecture Decisions
- **MVC pattern** on the backend — controllers handle business logic, routes are thin
- **Centralized Axios instance** with request interceptors to auto-attach JWT and response interceptors for auto logout on 401
- **React Context API** for global auth state — avoids prop drilling across the component tree
- **MongoDB aggregation pipeline** for dashboard stats — single DB round trip instead of six separate count queries
- **Compound indexes** on the Application model for fast filtering by user + status

## Project Structure

jobtrack/
├── server/
│   ├── config/          # MongoDB connection
│   ├── controllers/     # Business logic (auth, applications, dashboard, user)
│   ├── middleware/       # JWT auth guard + centralized error handler
│   ├── models/          # Mongoose schemas (User, Application)
│   └── routes/          # REST API route definitions
└── client/
└── src/
├── api/         # Axios API layer — one file per resource
├── components/  # Reusable UI components (Navbar, Cards, Modals, Badges)
├── context/     # AuthContext — global login state
├── pages/       # Route-level page components
└── utils/       # Shared constants and date helpers

## API Endpoints

| Method | Endpoint                    | Description              | Auth |
|--------|-----------------------------|--------------------------|------|
| POST   | /api/auth/register          | Register new user        | No   |
| POST   | /api/auth/login             | Login and get JWT        | No   |
| GET    | /api/auth/me                | Get logged in user       | Yes  |
| GET    | /api/applications           | Get all applications     | Yes  |
| POST   | /api/applications           | Create application       | Yes  |
| GET    | /api/applications/:id       | Get one application      | Yes  |
| PUT    | /api/applications/:id       | Update application       | Yes  |
| DELETE | /api/applications/:id       | Delete application       | Yes  |
| GET    | /api/dashboard/stats        | Get dashboard stats      | Yes  |
| GET    | /api/user/profile           | Get user profile         | Yes  |
| PUT    | /api/user/profile           | Update profile           | Yes  |
| PUT    | /api/user/change-password   | Change password          | Yes  |

## Getting Started

### Prerequisites
- Node.js v18+
- MongoDB Atlas account (free at cloud.mongodb.com)

### Backend Setup
```bash
cd server
npm install
cp .env.example .env
```

Open `.env` and fill in:
PORT=9000
MONGO_URI=your_mongodb_atlas_connection_string
JWT_SECRET=any_long_random_string
JWT_EXPIRE=7d

```bash
npm run dev
# API running at http://localhost:9000
```

### Frontend Setup
```bash
cd client
npm install
npm start
# App running at http://localhost:3000
```

## Environment Variables

| Variable    | Description                        |
|-------------|------------------------------------|
| PORT        | Port for the Express server        |
| MONGO_URI   | MongoDB Atlas connection string    |
| JWT_SECRET  | Secret key for signing JWT tokens  |
| JWT_EXPIRE  | Token expiry duration (e.g. 7d)    |