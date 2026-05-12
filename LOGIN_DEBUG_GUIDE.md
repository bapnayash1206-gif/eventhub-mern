# 🐛 Login/Signup Not Working - DEBUG GUIDE

## ❌ Problem
Cannot create account or login

## 🔍 Root Cause
**BACKEND SERVER IS NOT RUNNING!**

---

## ✅ SOLUTION: Start the Backend Server

### Step 1: Open Terminal in Backend Folder
```bash
cd backend
```

### Step 2: Start Backend
```bash
npm run dev
```

You should see:
```
Server running on http://localhost:5000
MongoDB Connected: ...
```

### Step 3: Keep Terminal Open
**DO NOT CLOSE THIS TERMINAL!** Backend must stay running.

---

## 🧪 Quick Test

### Test Backend is Running:
Open browser: http://localhost:5000/api/health

Should show:
```json
{
  "success": true,
  "message": "EventHub API running"
}
```

### Test Login API:
```bash
cd backend
node test_frontend_auth.js
```

Should show all tests passing ✅

---

## 🚀 Start Everything (Recommended)

### Option 1: Use Batch File
Double-click: `START_EVENTHUB.bat`

This starts both backend and frontend automatically.

### Option 2: Manual Start

**Terminal 1 (Backend):**
```bash
cd backend
npm run dev
```

**Terminal 2 (Frontend):**
```bash
npm run dev
```

---

## 🔧 What I Fixed

### 1. Better Error Messages
**File:** `src/app/lib/auth.jsx`

Now shows:
- ❌ "Cannot connect to server. Please make sure the backend is running."
- Instead of generic "fetch failed"

### 2. Network Error Detection
Detects when backend is down and shows helpful message.

---

## 📋 Troubleshooting Checklist

### ✅ Backend Running?
```bash
netstat -ano | findstr :5000
```
Should show: `LISTENING 5000`

If not: `cd backend && npm run dev`

### ✅ Frontend Running?
```bash
netstat -ano | findstr :5174
```
Should show: `LISTENING 5174`

If not: `npm run dev`

### ✅ MongoDB Connected?
Check backend terminal for:
```
MongoDB Connected: localhost
```

### ✅ No Port Conflicts?
If port 5000 is busy:
```bash
# Find process using port 5000
netstat -ano | findstr :5000

# Kill process (replace PID)
taskkill /PID <PID> /F
```

---

## 🎯 Test Login After Starting Backend

### 1. Start Backend
```bash
cd backend
npm run dev
```

### 2. Open Frontend
http://localhost:5174/login

### 3. Try Login
```
Email: student@college.edu
Password: student123
```

Should work! ✅

### 4. Try Signup
```
Name: Test User
Email: test@college.edu
Password: test123
Role: Student
```

Should work! ✅

---

## 🔴 Common Errors & Solutions

### Error: "Cannot connect to server"
**Cause:** Backend not running
**Solution:** Start backend with `npm run dev`

### Error: "fetch failed"
**Cause:** Backend not running
**Solution:** Start backend with `npm run dev`

### Error: "Invalid credentials"
**Cause:** Wrong password
**Solution:** Use correct password (student123, organizer123, admin123)

### Error: "Email already registered"
**Cause:** Email exists in database
**Solution:** Use different email or login instead

### Error: "Port 5000 already in use"
**Cause:** Another process using port 5000
**Solution:** Kill that process or change port in .env

---

## 📊 System Status

| Component | Status | Port | URL |
|-----------|--------|------|-----|
| Backend | ❌ NOT RUNNING | 5000 | http://localhost:5000 |
| Frontend | ❌ NOT RUNNING | 5174 | http://localhost:5174 |
| MongoDB | ✅ Available | 27017 | mongodb://localhost:27017 |

---

## 🎯 Quick Start Commands

### Start Backend Only:
```bash
cd backend
npm run dev
```

### Start Frontend Only:
```bash
npm run dev
```

### Start Both (Windows):
```bash
START_EVENTHUB.bat
```

### Check Status:
```bash
# Backend
curl http://localhost:5000/api/health

# Frontend
curl http://localhost:5174
```

---

## ✅ Verification Steps

1. ✅ Backend running on port 5000
2. ✅ Frontend running on port 5174
3. ✅ MongoDB connected
4. ✅ Can access http://localhost:5174/login
5. ✅ Can login with student@college.edu
6. ✅ Can create new account
7. ✅ Redirects to dashboard after login

---

## 🎉 Summary

**Issue:** Login/Signup not working
**Cause:** Backend server not running
**Solution:** Start backend with `npm run dev`

**After starting backend, everything will work!**

---

## 📝 Remember

**ALWAYS keep backend running in a terminal while using the app!**

Backend = API Server (handles login, database, etc.)
Frontend = React App (what you see in browser)

Both must be running for the app to work!
