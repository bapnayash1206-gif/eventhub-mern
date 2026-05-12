# 🚀 GitHub & Vercel Deployment Guide

Complete guide to push your EventHub project to GitHub and deploy to Vercel.

---

## 📋 Prerequisites

1. **GitHub Account** - [Sign up at github.com](https://github.com/signup)
2. **Vercel Account** - [Sign up at vercel.com](https://vercel.com/signup) (use GitHub login)
3. **MongoDB Atlas Account** - [Sign up at mongodb.com/cloud/atlas](https://www.mongodb.com/cloud/atlas/register)
4. **Git Installed** - [Download Git](https://git-scm.com/downloads)

---

## 🗄️ STEP 1: Setup MongoDB Atlas (Cloud Database)

### 1.1 Create MongoDB Cluster

1. Go to [MongoDB Atlas](https://cloud.mongodb.com/)
2. Click **"Build a Database"**
3. Choose **FREE** tier (M0 Sandbox)
4. Select **AWS** as provider
5. Choose region closest to you
6. Cluster Name: `EventHub` (or any name)
7. Click **"Create Cluster"**

### 1.2 Create Database User

1. Go to **Database Access** (left sidebar)
2. Click **"Add New Database User"**
3. Authentication Method: **Password**
4. Username: `eventhub_admin` (or any name)
5. Password: Click **"Autogenerate Secure Password"** (SAVE THIS!)
6. Database User Privileges: **Read and write to any database**
7. Click **"Add User"**

### 1.3 Whitelist IP Address

1. Go to **Network Access** (left sidebar)
2. Click **"Add IP Address"**
3. Click **"Allow Access from Anywhere"** (for Vercel deployment)
4. IP Address: `0.0.0.0/0` (automatically filled)
5. Click **"Confirm"**

### 1.4 Get Connection String

1. Go to **Database** (left sidebar)
2. Click **"Connect"** on your cluster
3. Choose **"Connect your application"**
4. Driver: **Node.js**, Version: **5.5 or later**
5. Copy the connection string:
   ```
   mongodb+srv://eventhub_admin:<password>@cluster0.xxxxx.mongodb.net/?retryWrites=true&w=majority
   ```
6. Replace `<password>` with your actual password
7. Add database name before `?`: 
   ```
   mongodb+srv://eventhub_admin:YOUR_PASSWORD@cluster0.xxxxx.mongodb.net/eventhub?retryWrites=true&w=majority
   ```

**SAVE THIS CONNECTION STRING - YOU'LL NEED IT FOR VERCEL!**

---

## 📦 STEP 2: Prepare Project for GitHub

### 2.1 Update Backend for Production

Open `backend/server.js` and verify CORS configuration allows your Vercel frontend:

```javascript
const allowedOrigins = process.env.ALLOWED_ORIGINS 
  ? process.env.ALLOWED_ORIGINS.split(',') 
  : ['http://localhost:5173', 'http://localhost:5174', 'http://localhost:5175'];
```

This is already configured! ✅

### 2.2 Update Frontend API Configuration

The `src/app/lib/api.js` already supports environment variables:

```javascript
export function getApiOrigin() {
  return import.meta.env.VITE_API_BASE_URL || DEFAULT_ORIGIN;
}
```

This is already configured! ✅

### 2.3 Files Already Created

✅ `.gitignore` - Excludes node_modules, .env, uploads, logs  
✅ `vercel.json` - Vercel deployment configuration  
✅ `.env.example` - Template for environment variables  
✅ `backend/uploads/.gitkeep` - Preserves uploads directory  

---

## 🐙 STEP 3: Push to GitHub

### 3.1 Initialize Git Repository

Open terminal in your project folder:

```bash
cd "c:\Users\bapna\Downloads\Event Management System using Dashboard"
git init
```

### 3.2 Add All Files

```bash
git add .
```

### 3.3 Create First Commit

```bash
git commit -m "Initial commit: EventHub MERN Stack Application"
```

### 3.4 Create GitHub Repository

1. Go to [github.com/new](https://github.com/new)
2. Repository name: `eventhub-mern` (or any name)
3. Description: `Full-stack Event Management System built with MERN stack`
4. Visibility: **Public** (or Private if you prefer)
5. **DO NOT** initialize with README, .gitignore, or license
6. Click **"Create repository"**

### 3.5 Push to GitHub

Copy the commands from GitHub (replace with your username):

```bash
git remote add origin https://github.com/YOUR_USERNAME/eventhub-mern.git
git branch -M main
git push -u origin main
```

**Your code is now on GitHub!** 🎉

---

## ☁️ STEP 4: Deploy Backend to Vercel

### 4.1 Import Backend Project

1. Go to [vercel.com/dashboard](https://vercel.com/dashboard)
2. Click **"Add New..."** → **"Project"**
3. Import your GitHub repository: `eventhub-mern`
4. Click **"Import"**

### 4.2 Configure Backend Deployment

**Project Settings:**
- **Framework Preset:** Other
- **Root Directory:** `backend` (click Edit → select `backend` folder)
- **Build Command:** Leave empty or `npm install`
- **Output Directory:** Leave empty
- **Install Command:** `npm install`

### 4.3 Add Environment Variables

Click **"Environment Variables"** and add these:

| Name | Value |
|------|-------|
| `MONGO_URI` | Your MongoDB Atlas connection string |
| `JWT_SECRET` | `eventhub_production_secret_key_2024_secure` |
| `JWT_EXPIRE` | `7d` |
| `PORT` | `5000` |
| `ALLOWED_ORIGINS` | `https://your-frontend.vercel.app` (update after frontend deploy) |

**Important:** Use your actual MongoDB Atlas connection string from Step 1.4!

### 4.4 Deploy Backend

1. Click **"Deploy"**
2. Wait 2-3 minutes for deployment
3. Copy your backend URL: `https://eventhub-backend-xxxxx.vercel.app`

**Your backend is live!** 🚀

---

## 🎨 STEP 5: Deploy Frontend to Vercel

### 5.1 Import Frontend Project

1. Go to [vercel.com/dashboard](https://vercel.com/dashboard)
2. Click **"Add New..."** → **"Project"**
3. Import the SAME GitHub repository: `eventhub-mern`
4. Click **"Import"**

### 5.2 Configure Frontend Deployment

**Project Settings:**
- **Framework Preset:** Vite
- **Root Directory:** `.` (root - leave as is)
- **Build Command:** `npm run build`
- **Output Directory:** `dist`
- **Install Command:** `npm install`

### 5.3 Add Environment Variables

Click **"Environment Variables"** and add:

| Name | Value |
|------|-------|
| `VITE_API_BASE_URL` | `https://eventhub-backend-xxxxx.vercel.app` |

**Use your actual backend URL from Step 4.4!**

### 5.4 Deploy Frontend

1. Click **"Deploy"**
2. Wait 2-3 minutes for deployment
3. Copy your frontend URL: `https://eventhub-xxxxx.vercel.app`

**Your frontend is live!** 🎉

---

## 🔗 STEP 6: Connect Frontend & Backend

### 6.1 Update Backend CORS

1. Go to your **backend project** on Vercel
2. Go to **Settings** → **Environment Variables**
3. Edit `ALLOWED_ORIGINS` variable
4. Add your frontend URL:
   ```
   http://localhost:5173,https://eventhub-xxxxx.vercel.app
   ```
5. Click **"Save"**
6. Go to **Deployments** tab
7. Click **"..."** on latest deployment → **"Redeploy"**

### 6.2 Test Your Application

1. Open your frontend URL: `https://eventhub-xxxxx.vercel.app`
2. Try to login with admin credentials:
   - Email: `admin@college.edu`
   - Password: `admin123`

**If login works, your app is fully deployed!** ✅

---

## 🌱 STEP 7: Seed Database (Optional)

If your MongoDB Atlas database is empty, seed it with initial data:

### Option 1: Run Seed Script Locally

```bash
cd backend
# Update .env with MongoDB Atlas connection string
node seed.js
```

### Option 2: Create Admin User Manually

Use MongoDB Atlas web interface:
1. Go to **Database** → **Browse Collections**
2. Create collection: `users`
3. Insert document:
```json
{
  "name": "Admin User",
  "email": "admin@college.edu",
  "password": "$2a$12$LQv3c1yqBWVHxkd0LHAkCOYz6TtxMQJqhN8/LewY5GyYIeWEHaSuu",
  "role": "admin",
  "eventsAttended": 0,
  "badges": [],
  "categoryStats": {},
  "feedbackCount": 0,
  "consecutiveEvents": 0,
  "notifications": {
    "email": true,
    "push": true,
    "reminders": true,
    "marketing": false
  }
}
```

Password hash is for: `admin123`

---

## 📝 STEP 8: Update README (Optional)

Create a professional README for your GitHub repository:

```bash
# Update README.md with:
- Project description
- Live demo links (Vercel URLs)
- Features list
- Tech stack
- Installation instructions
- Screenshots
```

---

## 🔄 STEP 9: Future Updates

### To Update Your Deployed App:

1. Make changes locally
2. Commit changes:
   ```bash
   git add .
   git commit -m "Description of changes"
   git push
   ```
3. Vercel automatically redeploys! ✨

---

## 🎯 Quick Reference

### Your URLs (Update these after deployment):

- **Frontend:** `https://eventhub-xxxxx.vercel.app`
- **Backend:** `https://eventhub-backend-xxxxx.vercel.app`
- **GitHub:** `https://github.com/YOUR_USERNAME/eventhub-mern`

### Admin Login:
- Email: `admin@college.edu`
- Password: `admin123`

### Organizer Login:
- Email: `organizer@college.edu`
- Password: `organizer123`

### Student Login:
- Email: `student@college.edu`
- Password: `student123`

---

## 🐛 Troubleshooting

### Issue: "Cannot connect to server"

**Solution:** Check backend environment variables, especially `MONGO_URI`

### Issue: "CORS error"

**Solution:** Update `ALLOWED_ORIGINS` in backend environment variables to include your frontend URL

### Issue: "Database connection failed"

**Solution:** 
1. Check MongoDB Atlas IP whitelist (should be `0.0.0.0/0`)
2. Verify connection string has correct password
3. Ensure database user has read/write permissions

### Issue: "Build failed"

**Solution:** 
1. Check Vercel build logs
2. Ensure all dependencies are in `package.json`
3. Verify Node.js version compatibility

### Issue: "File uploads not working"

**Solution:** Vercel has read-only filesystem. For production, use cloud storage like AWS S3 or Cloudinary. Current uploads work locally but won't persist on Vercel.

---

## 🎓 What You've Accomplished

✅ Created MongoDB Atlas cloud database  
✅ Pushed full-stack MERN project to GitHub  
✅ Deployed backend API to Vercel  
✅ Deployed React frontend to Vercel  
✅ Connected frontend and backend in production  
✅ Made your project publicly accessible  

**Your EventHub application is now live on the internet!** 🌐

---

## 📚 Additional Resources

- [Vercel Documentation](https://vercel.com/docs)
- [MongoDB Atlas Documentation](https://docs.atlas.mongodb.com/)
- [Git Documentation](https://git-scm.com/doc)
- [GitHub Guides](https://guides.github.com/)

---

**Need Help?** Check Vercel deployment logs or MongoDB Atlas monitoring dashboard for detailed error messages.

**Good luck with your deployment!** 🚀
