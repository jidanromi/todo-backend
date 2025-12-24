# 📝 Todo App Backend

Backend API untuk aplikasi Todo App menggunakan **Node.js**, **Express**, dan **SQL Server**, sudah siap dijalankan dengan **Docker**.

---

## 🚀 Tech Stack
- Node.js
- Express.js
- SQL Server
- Docker
- Nginx (via frontend proxy)

---

## 📂 Project Structure
src/
├── controllers/
├── routes/
├── services/
├── config/
└── app.js
server.js

GET /api/tasks
POST /api/tasks
PUT /api/tasks/:id
DELETE /api/tasks/:id

✅ Features

CRUD Todo

Pagination

Validation middleware

Centralized error handler

Docker-ready

Clean architecture (controller / service / route)

📌 Notes

Backend ini digunakan bersama frontend React + Nginx

API diakses melalui reverse proxy /api
