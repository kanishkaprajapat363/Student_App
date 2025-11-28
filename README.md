# Students Notes App (Option B - Premium)

Premium Students Notes App — React + Node.js + MySQL with JWT auth and Admin panel.

## Features
- Signup / Login (JWT)
- Admin role to upload notes
- Students can upload notes (PDF / image)
- View, download, and search notes by subject/semester
- Tailwind-styled frontend (via CDN)

## Quick Start (local)
1. Setup MySQL and create database:
   ```sql
   CREATE DATABASE notes_app;
   USE notes_app;
   CREATE TABLE users (
     id INT AUTO_INCREMENT PRIMARY KEY,
     name VARCHAR(255),
     email VARCHAR(255) UNIQUE,
     password VARCHAR(255),
     role VARCHAR(50) DEFAULT 'student'
   );
   CREATE TABLE notes (
     id INT AUTO_INCREMENT PRIMARY KEY,
     title VARCHAR(255),
     subject VARCHAR(255),
     semester VARCHAR(50),
     file VARCHAR(255),
     uploaded_by INT,
     uploaded_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
     FOREIGN KEY (uploaded_by) REFERENCES users(id)
   );
   ```
2. Backend:
   - cd backend
   - copy `.env.example` to `.env` and set values
   - npm install
   - npm run start
3. Frontend:
   - cd frontend
   - npm install
   - npm run dev
4. Open http://localhost:5173 (Vite default) and backend at port set in .env (default 5000)

## Notes
- Uploads are stored in backend/uploads
- For a production-ready deploy, use cloud file storage (S3/Cloudinary) and secure secrets.
