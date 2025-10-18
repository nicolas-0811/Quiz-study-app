# 📋 Deployment Checklist

Use this checklist to track your deployment progress!

## Pre-Deployment
- [ ] Code is ready (already done! ✅)
- [ ] Created GitHub account
- [ ] Created Render account (or Railway/Vercel)

## GitHub Setup
- [ ] Initialized git in project (`git init`)
- [ ] Created repository on GitHub
- [ ] Pushed code to GitHub
  ```bash
  git add .
  git commit -m "Ready for deployment"
  git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git
  git branch -M main
  git push -u origin main
  ```

## Backend Deployment (Render)
- [ ] Created new Web Service on Render
- [ ] Connected GitHub repository
- [ ] Set Build Command: `npm install`
- [ ] Set Start Command: `node backend/server.js`
- [ ] Selected Free tier
- [ ] Added environment variable:
  - Key: `FRONTEND_URL`
  - Value: `*` (will update later)
- [ ] Deployed successfully
- [ ] Copied backend URL: `_______________________________________`

## Frontend Deployment (Render)
- [ ] Created new Static Site on Render
- [ ] Connected same GitHub repository
- [ ] Set Root Directory: `frontend`
- [ ] Set Build Command: `npm install && npm run build`
- [ ] Set Publish Directory: `frontend/dist`
- [ ] Added environment variable:
  - Key: `VITE_API_URL`
  - Value: (your backend URL)
- [ ] Deployed successfully
- [ ] Copied frontend URL: `_______________________________________`

## Final Steps
- [ ] Updated backend `FRONTEND_URL` to actual frontend URL
- [ ] Tested app by opening frontend URL
- [ ] Verified quiz generation works
- [ ] Verified quiz submission works
- [ ] Shared frontend URL with classmates! 🎉

## Share This URL
**Your app is live at:**
```
_______________________________________
```

## Troubleshooting
If something doesn't work:
- [ ] Checked Render logs for errors
- [ ] Verified environment variables are set correctly
- [ ] Tried redeploying from Render dashboard
- [ ] Checked DEPLOYMENT.md for solutions

---

**Need help?** Check DEPLOYMENT.md for detailed instructions!

