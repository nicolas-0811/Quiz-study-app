# 🚀 Deployment Guide

This guide will help you deploy your Quiz Study App so your classmates can access it online!

## ✅ Code is Ready!

Your code has been prepared for deployment with:
- ✅ Environment variable support for API URL
- ✅ Dynamic port configuration for hosting
- ✅ CORS setup for production

---

## Option 1: Deploy to Render (Recommended - 100% Free)

### Prerequisites
1. Create a GitHub account at [github.com](https://github.com) (if you don't have one)
2. Push your code to GitHub (see instructions below)
3. Create a free account at [render.com](https://render.com)

### Step 1: Push to GitHub

```bash
# Initialize git (skip if already done)
git init

# Add all files
git add .

# Commit your changes
git commit -m "Ready for deployment"

# Create a new repository on GitHub, then:
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git
git branch -M main
git push -u origin main
```

### Step 2: Deploy Backend

1. Go to [render.com](https://render.com) and sign in
2. Click **"New +"** → **"Web Service"**
3. Click **"Connect GitHub"** and authorize Render
4. Select your repository
5. Configure the service:
   - **Name:** `quiz-app-backend` (or any name you like)
   - **Region:** Choose closest to you
   - **Branch:** `main`
   - **Root Directory:** (leave blank)
   - **Runtime:** `Node`
   - **Build Command:** `npm install`
   - **Start Command:** `node backend/server.js`
   - **Instance Type:** **Free**
6. Click **"Advanced"** and add Environment Variable:
   - **Key:** `FRONTEND_URL`
   - **Value:** `*` (allows all origins for now, we'll update this)
7. Click **"Create Web Service"**
8. Wait for deployment (takes 2-3 minutes)
9. **IMPORTANT:** Copy your backend URL (e.g., `https://quiz-app-backend.onrender.com`)

### Step 3: Deploy Frontend

1. Click **"New +"** → **"Static Site"**
2. Select your same repository
3. Configure the static site:
   - **Name:** `quiz-app-frontend` (or any name you like)
   - **Branch:** `main`
   - **Root Directory:** `frontend`
   - **Build Command:** `npm install && npm run build`
   - **Publish Directory:** `frontend/dist`
4. Click **"Advanced"** and add Environment Variable:
   - **Key:** `VITE_API_URL`
   - **Value:** Your backend URL from Step 2 (e.g., `https://quiz-app-backend.onrender.com`)
5. Click **"Create Static Site"**
6. Wait for deployment (takes 2-3 minutes)
7. **Copy your frontend URL** - this is what you'll share!

### Step 4: Update Backend CORS (Optional but Recommended)

1. Go back to your backend service on Render
2. Go to **"Environment"** tab
3. Update the `FRONTEND_URL` variable:
   - Change from `*` to your actual frontend URL (e.g., `https://quiz-app-frontend.onrender.com`)
4. Service will automatically redeploy

### Step 5: Share with Classmates! 🎉

Share your frontend URL (e.g., `https://quiz-app-frontend.onrender.com`) with your classmates!

---

## Option 2: Deploy to Railway (Alternative - $5 Free Credit/Month)

### Prerequisites
- GitHub account
- Free Railway account at [railway.app](https://railway.app)

### Steps

1. Push your code to GitHub (see Step 1 above)
2. Go to [railway.app](https://railway.app) and sign up with GitHub
3. Click **"New Project"** → **"Deploy from GitHub repo"**
4. Select your repository
5. Railway will auto-detect and deploy both services!
6. Go to each service and set environment variables:
   
   **Backend Service:**
   - `FRONTEND_URL`: Your frontend URL from Railway
   
   **Frontend Service:**
   - `VITE_API_URL`: Your backend URL from Railway

7. Railway will automatically give you public URLs for both services

---

## Option 3: Deploy to Vercel (Frontend) + Render (Backend)

### Backend on Render
Follow Steps 2-4 from Option 1 above

### Frontend on Vercel

1. Go to [vercel.com](https://vercel.com) and sign up
2. Click **"Add New"** → **"Project"**
3. Import your GitHub repository
4. Configure:
   - **Root Directory:** `frontend`
   - **Framework Preset:** Vite
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
5. Add Environment Variable:
   - **Key:** `VITE_API_URL`
   - **Value:** Your Render backend URL
6. Click **"Deploy"**
7. Share your Vercel URL with classmates!

---

## ⚠️ Important Notes

### Free Tier Limitations
- **Render Free Tier:** Backend goes to sleep after 15 minutes of inactivity
  - First request after sleep takes 30-60 seconds to wake up
  - Subsequent requests are fast
  - Perfect for study apps with occasional use
- **No credit card required** for Render free tier
- **Automatic deploys:** Every time you push to GitHub, your app auto-updates!

### Local Development
Your app still works locally! Just run:
```bash
npm run dev
```

The environment variables will automatically fall back to `localhost` when not in production.

---

## 🐛 Troubleshooting

### "Failed to generate quiz" error
- Check that backend is awake (visit backend URL in browser)
- Verify `VITE_API_URL` environment variable is set correctly
- Check Render logs for backend errors

### CORS errors
- Make sure `FRONTEND_URL` on backend matches your actual frontend URL
- No trailing slashes in URLs

### Build fails
- Check build logs on Render/Vercel
- Make sure all dependencies are in `package.json`
- Try building locally first: `cd frontend && npm run build`

---

## 📊 Monitoring Your App

### Render Dashboard
- View logs in real-time
- Monitor deployment status
- Check when backend last went to sleep

### Keep Backend Awake (Optional)
If you want to prevent the backend from sleeping, you can:
1. Use a free service like [UptimeRobot](https://uptimerobot.com)
2. Ping your backend URL every 10 minutes
3. **Note:** This isn't usually necessary for study apps

---

## 🔄 Updating Your App

After making changes:
```bash
git add .
git commit -m "Description of changes"
git push
```

Render will automatically redeploy your app!

---

## 📝 URLs to Save

After deployment, save these URLs:

- **Backend URL:** `___________________________________`
- **Frontend URL:** `___________________________________` ← Share this with classmates!
- **GitHub Repo:** `___________________________________`
- **Render Dashboard:** `___________________________________`

---

## Need Help?

Common issues and solutions in the Troubleshooting section above. If you need more help:
- Check Render documentation: [render.com/docs](https://render.com/docs)
- Check deployment logs in Render dashboard

Good luck! 🚀

