# Smart Lost & Found System

A full-stack lost and found system built with:
- Frontend: React
- Backend: PHP REST API
- Database: MySQL

## Project Structure

- `frontend/` React application
- `backend/` PHP REST API with controllers, models, and routes
- `database/` SQL scripts (`database.sql`, `procedures.sql`, `views.sql`, `triggers.sql`)

## 1. Database Setup

1. Open phpMyAdmin or MySQL CLI.
2. Run scripts in this exact order:
   1. `database/database.sql`
   2. `database/procedures.sql`
   3. `database/views.sql`
   4. `database/triggers.sql`

## 2. Backend Setup (XAMPP)

1. Place project in `htdocs` (already done in your case).
2. Update DB credentials if needed in `backend/config/database.php`.
3. Start Apache and MySQL.
4. API base URL will be:
   - `http://localhost/Smart%20Lost/backend`

## 3. Frontend Setup

1. Open terminal in `frontend`.
2. Install dependencies:
   - `npm install`
3. Start app:
   - `npm start`
4. Optional env file (`frontend/.env`):
   - `REACT_APP_API_ROOT=http://localhost/Smart%20Lost/backend`
   - `REACT_APP_API_BASE=http://localhost/Smart%20Lost/backend/index.php`

## Main Endpoints

- `POST /api/register`
- `POST /api/login`
- `GET /api/items`
- `POST /api/items`
- `GET /api/items/{id}`
- `POST /api/claim`
- `GET /api/messages`
- `POST /api/messages`
- `GET /api/notifications`

## Default Seed Accounts (from SQL)

- Admin: `admin@lostfound.com` / `admin123`
- User: `ahmed@email.com` / `user123`
- Staff: `staff@email.com` / `staff123`
