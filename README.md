# Expense Tracker

Local MERN Expense Tracker

Quick start

1. Backend

```powershell
cd backend
npm install
copy .env.example .env
# Edit .env and set MONGO_URI and JWT_SECRET
npm run dev  # or npm start if nodemon not installed
```

2. Frontend

```powershell
cd frontend
npm install
npm run dev
```

Open frontend at http://localhost:5174 and the backend API at http://localhost:5000/api

Notes
- Use `.env` to secure DB credentials and `JWT_SECRET`.
- I added basic route protection and styles. You can improve UI with a UI framework.
