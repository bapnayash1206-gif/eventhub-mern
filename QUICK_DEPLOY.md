# 🚀 Quick Deployment Commands

## Step 1: Initialize Git & Push to GitHub

```bash
# Navigate to project folder
cd "c:\Users\bapna\Downloads\Event Management System using Dashboard"

# Initialize Git
git init

# Add all files
git add .

# Create first commit
git commit -m "Initial commit: EventHub MERN Stack Application"

# Add GitHub remote (replace YOUR_USERNAME with your GitHub username)
git remote add origin https://github.com/YOUR_USERNAME/eventhub-mern.git

# Push to GitHub
git branch -M main
git push -u origin main
```

## Step 2: MongoDB Atlas Setup

1. Go to https://cloud.mongodb.com/
2. Create FREE cluster (M0)
3. Create database user with password
4. Whitelist IP: `0.0.0.0/0` (allow all)
5. Get connection string:
   ```
   mongodb+srv://username:password@cluster0.xxxxx.mongodb.net/eventhub?retryWrites=true&w=majority
   ```

## Step 3: Deploy Backend to Vercel

1. Go to https://vercel.com/dashboard
2. Click "Add New..." → "Project"
3. Import your GitHub repo
4. **Root Directory:** `backend`
5. **Environment Variables:**
   - `MONGO_URI` = Your MongoDB Atlas connection string
   - `JWT_SECRET` = `eventhub_production_secret_2024`
   - `JWT_EXPIRE` = `7d`
   - `PORT` = `5000`
   - `ALLOWED_ORIGINS` = `https://your-frontend.vercel.app` (update later)
6. Click "Deploy"
7. Copy backend URL: `https://eventhub-backend-xxxxx.vercel.app`

## Step 4: Deploy Frontend to Vercel

1. Go to https://vercel.com/dashboard
2. Click "Add New..." → "Project"
3. Import SAME GitHub repo
4. **Root Directory:** `.` (root)
5. **Framework:** Vite
6. **Environment Variables:**
   - `VITE_API_BASE_URL` = Your backend URL from Step 3
7. Click "Deploy"
8. Copy frontend URL: `https://eventhub-xxxxx.vercel.app`

## Step 5: Update Backend CORS

1. Go to backend project on Vercel
2. Settings → Environment Variables
3. Edit `ALLOWED_ORIGINS`:
   ```
   http://localhost:5173,https://eventhub-xxxxx.vercel.app
   ```
4. Deployments → Redeploy latest

## Step 6: Test Your App

Open your frontend URL and login:
- Email: `admin@college.edu`
- Password: `admin123`

## Future Updates

```bash
# Make changes locally
git add .
git commit -m "Your update message"
git push

# Vercel auto-deploys! ✨
```

## Troubleshooting

### CORS Error
Update `ALLOWED_ORIGINS` in backend Vercel environment variables

### Database Connection Failed
- Check MongoDB Atlas IP whitelist (0.0.0.0/0)
- Verify connection string password
- Ensure database user has read/write permissions

### Build Failed
Check Vercel deployment logs for specific errors

---

**That's it! Your app is live! 🎉**
