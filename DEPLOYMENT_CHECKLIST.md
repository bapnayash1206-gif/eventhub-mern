# ✅ Deployment Checklist

Use this checklist to ensure successful deployment to GitHub and Vercel.

## 📦 Pre-Deployment (Local Setup)

- [ ] All features working locally
- [ ] Backend running on `http://localhost:5000`
- [ ] Frontend running on `http://localhost:5173`
- [ ] MongoDB connected (local or Atlas)
- [ ] Test all user roles (admin, organizer, student)
- [ ] Test key features:
  - [ ] Login/Signup
  - [ ] Event creation
  - [ ] Event registration
  - [ ] QR code scanning
  - [ ] Badge awarding
  - [ ] Notifications
  - [ ] Dashboard analytics

## 🗄️ MongoDB Atlas Setup

- [ ] Created MongoDB Atlas account
- [ ] Created FREE M0 cluster
- [ ] Created database user with password
- [ ] Saved username and password securely
- [ ] Added IP whitelist: `0.0.0.0/0`
- [ ] Copied connection string
- [ ] Replaced `<password>` in connection string
- [ ] Added database name `/eventhub` before `?`
- [ ] Tested connection string locally (optional)

## 🐙 GitHub Setup

- [ ] Created GitHub account
- [ ] Installed Git on computer
- [ ] Created new repository on GitHub
- [ ] Repository name: `eventhub-mern` (or your choice)
- [ ] Repository is Public or Private (your choice)
- [ ] Did NOT initialize with README/gitignore

## 📤 Push to GitHub

- [ ] Opened terminal in project folder
- [ ] Ran `git init`
- [ ] Ran `git add .`
- [ ] Ran `git commit -m "Initial commit: EventHub MERN Stack Application"`
- [ ] Ran `git remote add origin https://github.com/YOUR_USERNAME/eventhub-mern.git`
- [ ] Ran `git branch -M main`
- [ ] Ran `git push -u origin main`
- [ ] Verified code is on GitHub

## ☁️ Vercel Backend Deployment

- [ ] Created Vercel account (using GitHub login)
- [ ] Clicked "Add New..." → "Project"
- [ ] Imported GitHub repository
- [ ] Set Root Directory to `backend`
- [ ] Added environment variables:
  - [ ] `MONGO_URI` = MongoDB Atlas connection string
  - [ ] `JWT_SECRET` = Strong secret key
  - [ ] `JWT_EXPIRE` = `7d`
  - [ ] `PORT` = `5000`
  - [ ] `ALLOWED_ORIGINS` = `http://localhost:5173` (will update later)
- [ ] Clicked "Deploy"
- [ ] Deployment successful (green checkmark)
- [ ] Copied backend URL: `https://eventhub-backend-xxxxx.vercel.app`
- [ ] Tested backend health: `https://your-backend-url/api/health`

## 🎨 Vercel Frontend Deployment

- [ ] Clicked "Add New..." → "Project"
- [ ] Imported SAME GitHub repository
- [ ] Root Directory: `.` (root - default)
- [ ] Framework Preset: Vite (auto-detected)
- [ ] Added environment variable:
  - [ ] `VITE_API_BASE_URL` = Your backend URL
- [ ] Clicked "Deploy"
- [ ] Deployment successful (green checkmark)
- [ ] Copied frontend URL: `https://eventhub-xxxxx.vercel.app`
- [ ] Opened frontend URL in browser

## 🔗 Connect Frontend & Backend

- [ ] Went to backend project on Vercel
- [ ] Settings → Environment Variables
- [ ] Edited `ALLOWED_ORIGINS` to include frontend URL:
  ```
  http://localhost:5173,https://eventhub-xxxxx.vercel.app
  ```
- [ ] Saved changes
- [ ] Deployments tab → Clicked "..." → "Redeploy"
- [ ] Redeployment successful

## 🧪 Testing Deployed Application

- [ ] Opened frontend URL
- [ ] Page loads without errors
- [ ] No console errors (F12 → Console)
- [ ] Tested login with admin credentials:
  - Email: `admin@college.edu`
  - Password: `admin123`
- [ ] Login successful
- [ ] Dashboard loads with data
- [ ] Tested creating an event (organizer/admin)
- [ ] Tested event registration (student)
- [ ] Tested QR code generation
- [ ] Tested notifications
- [ ] Tested theme switcher
- [ ] Tested on mobile device (responsive)

## 🌱 Database Seeding (If Empty)

- [ ] Checked if database has data
- [ ] If empty, ran seed script locally:
  ```bash
  cd backend
  node seed.js
  ```
- [ ] Or created admin user manually in MongoDB Atlas
- [ ] Verified users exist in database

## 📝 Documentation Updates

- [ ] Updated README.md with live demo URLs
- [ ] Added screenshots to README (optional)
- [ ] Updated your name/GitHub profile in README
- [ ] Committed and pushed updates:
  ```bash
  git add .
  git commit -m "Updated README with live demo links"
  git push
  ```

## 🎉 Final Verification

- [ ] Frontend URL works: `https://eventhub-xxxxx.vercel.app`
- [ ] Backend URL works: `https://eventhub-backend-xxxxx.vercel.app/api/health`
- [ ] GitHub repository is public/accessible
- [ ] All features working in production
- [ ] No CORS errors
- [ ] No database connection errors
- [ ] Mobile responsive
- [ ] Fast loading times

## 📋 URLs to Save

Write down your URLs for future reference:

- **GitHub Repository:** `https://github.com/YOUR_USERNAME/eventhub-mern`
- **Frontend (Vercel):** `https://eventhub-xxxxx.vercel.app`
- **Backend (Vercel):** `https://eventhub-backend-xxxxx.vercel.app`
- **MongoDB Atlas:** `https://cloud.mongodb.com/`

## 🎓 Share Your Project

- [ ] Added live demo link to GitHub repository description
- [ ] Added topics/tags to GitHub repo (mern, react, nodejs, mongodb, event-management)
- [ ] Shared on LinkedIn/portfolio
- [ ] Added to resume/CV

---

## 🐛 Common Issues & Solutions

### Issue: "Cannot connect to server"
- ✅ Check `VITE_API_BASE_URL` in frontend Vercel settings
- ✅ Verify backend is deployed and running

### Issue: "CORS error"
- ✅ Update `ALLOWED_ORIGINS` in backend environment variables
- ✅ Redeploy backend after changes

### Issue: "Database connection failed"
- ✅ Check MongoDB Atlas IP whitelist (0.0.0.0/0)
- ✅ Verify connection string password is correct
- ✅ Ensure database user has read/write permissions

### Issue: "Login not working"
- ✅ Check if database is seeded with users
- ✅ Verify JWT_SECRET is set in backend environment
- ✅ Check browser console for errors

### Issue: "Images not uploading"
- ✅ Vercel has read-only filesystem
- ✅ For production, integrate cloud storage (AWS S3, Cloudinary)
- ✅ Current uploads work locally only

---

**Congratulations! Your EventHub application is now live! 🚀**

If all checkboxes are checked, you've successfully deployed a full-stack MERN application to production!
