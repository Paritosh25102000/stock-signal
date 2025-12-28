# 🚀 Deployment Guide - Stock Signal App

Complete guide to deploying your own instance of the Stock Signal app on free hosting platforms.

---

## 📋 Table of Contents

- [Prerequisites](#prerequisites)
- [Quick Deploy (5-10 minutes)](#quick-deploy-5-10-minutes)
- [Detailed Deployment Steps](#detailed-deployment-steps)
  - [Step 1: Deploy Backend (Render)](#step-1-deploy-backend-render)
  - [Step 2: Deploy Frontend (Vercel)](#step-2-deploy-frontend-vercel)
  - [Step 3: Verify Deployment](#step-3-verify-deployment)
- [Alternative Platforms](#alternative-platforms)
- [Local Development](#local-development)
- [Troubleshooting](#troubleshooting)
- [Cost Breakdown](#cost-breakdown)

---

## Prerequisites

Before deploying, ensure you have:

- ✅ GitHub account (free)
- ✅ This repository pushed to your GitHub account
- ✅ Vercel account (sign up with GitHub at https://vercel.com)
- ✅ Render account (sign up with GitHub at https://render.com)

**No credit card required** for free tier deployment!

---

## Quick Deploy (5-10 minutes)

### Architecture Overview

```
┌─────────────────┐         ┌─────────────────┐
│   Vercel        │────────▶│   Render        │
│   (Frontend)    │  HTTPS  │   (Backend)     │
│   React + Vite  │         │   Node.js       │
└─────────────────┘         └─────────────────┘
        │                            │
        │                            │
        ▼                            ▼
    GitHub Repo                Yahoo Finance API
   (auto-deploy)              (free, public)
```

### Deployment Flow

1. **Backend First** → Deploy to Render (get API URL)
2. **Frontend Second** → Deploy to Vercel (configure with backend URL)
3. **Done!** → Both auto-deploy on every push to `main`

---

## Detailed Deployment Steps

### Step 1: Deploy Backend (Render)

#### 1.1 Create Web Service

1. Go to https://render.com and log in with GitHub
2. Click **"New +"** → **"Web Service"**
3. Click **"Connect account"** to authorize GitHub access
4. Find and select your `stock-signal` repository

#### 1.2 Configure Service

Fill in the following settings:

| Setting | Value | Notes |
|---------|-------|-------|
| **Name** | `stock-signal-api` | Or any name you prefer |
| **Region** | Choose closest to you | For best performance |
| **Branch** | `main` | Auto-deploys on push |
| **Root Directory** | *(leave blank)* | Uses repo root |
| **Environment** | `Node` | Auto-detected |
| **Build Command** | `npm install` | Installs dependencies |
| **Start Command** | `npm start` | Runs server/index.js |
| **Plan** | **Free** | $0/month, 750 hrs/month |

#### 1.3 Advanced Settings (Optional)

Click **"Advanced"** to configure:

- **Auto-Deploy**: ✅ Enabled (default)
- **Environment Variables**: None required!

#### 1.4 Deploy

1. Click **"Create Web Service"**
2. Wait 2-3 minutes for build and deployment
3. Look for **"Your service is live 🎉"** message
4. **Copy your backend URL** - it will look like:
   ```
   https://stock-signal-api.onrender.com
   ```

#### 1.5 Test Backend

Visit your backend URL + `/api/stocks`:
```
https://stock-signal-api.onrender.com/api/stocks
```

You should see a JSON array of stock symbols. If you see this, your backend is working!

---

### Step 2: Deploy Frontend (Vercel)

#### 2.1 Import Project

1. Go to https://vercel.com and log in with GitHub
2. Click **"Add New..."** → **"Project"**
3. Find and **Import** your `stock-signal` repository

#### 2.2 Configure Project

| Setting | Value | Notes |
|---------|-------|-------|
| **Framework Preset** | `Vite` | Auto-detected |
| **Root Directory** | `./` | Uses repo root |
| **Build Command** | `npm run build` | Builds frontend only |
| **Output Directory** | `dist` | Vite's default |
| **Install Command** | `npm install` | Default |

#### 2.3 Environment Variables (CRITICAL!)

Click **"Environment Variables"** and add:

| Name | Value | Example |
|------|-------|---------|
| `VITE_API_BASE_URL` | `https://YOUR-BACKEND-URL.onrender.com/api` | `https://stock-signal-api.onrender.com/api` |

**Important**:
- Replace `YOUR-BACKEND-URL` with your actual Render URL from Step 1.4
- Don't forget the `/api` at the end!
- Make sure it starts with `https://` (not `http://`)

#### 2.4 Deploy

1. Click **"Deploy"**
2. Wait 1-2 minutes for build and deployment
3. Vercel will show **"Congratulations!"** when done
4. **Copy your frontend URL** - it will look like:
   ```
   https://stock-signal-XXXXX.vercel.app
   ```
   Or if you set a custom domain:
   ```
   https://stock-signal.vercel.app
   ```

#### 2.5 Test Frontend

1. Visit your Vercel URL
2. You should see the Stock Signal app
3. Select a stock (e.g., AAPL)
4. Click "Refresh" to fetch data
5. You should see a score appear!

If you see an error, check the [Troubleshooting](#troubleshooting) section.

---

### Step 3: Verify Deployment

#### 3.1 End-to-End Test

1. **Open your frontend URL** in a browser
2. **Open DevTools** (F12 or Cmd+Option+I)
3. **Go to Console tab**
4. **Refresh the page**
5. Look for these logs:
   ```
   Fetching stocks from: https://YOUR-BACKEND.onrender.com/api/stocks
   Stocks loaded: [...]
   ```

If you see these logs, everything is working correctly!

#### 3.2 Performance Check

**First Load**: The backend may take 30-60 seconds to wake up (Render free tier sleeps after 15 minutes of inactivity).

**Subsequent Loads**: Should be instant due to 10-minute caching.

#### 3.3 Update Your Documentation

Now that deployment is complete, update your README.md with the actual URLs:

1. Replace `https://stock-signal.vercel.app` with your real Vercel URL
2. Replace `https://stock-signal-api.onrender.com` with your real Render URL
3. Commit and push the changes

---

## Alternative Platforms

### Backend Alternatives to Render

#### Railway (Recommended)
- **Pros**: Better free tier, faster cold starts
- **Cons**: Requires GitHub OAuth
- **URL**: https://railway.app
- **Setup**: Nearly identical to Render

#### Heroku
- **Pros**: Industry standard, reliable
- **Cons**: No longer has free tier (requires credit card)
- **URL**: https://www.heroku.com

#### Fly.io
- **Pros**: Edge deployment, fast globally
- **Cons**: Requires Dockerfile, more complex setup
- **URL**: https://fly.io

### Frontend Alternatives to Vercel

#### Netlify
- **Pros**: Similar to Vercel, drag-and-drop deploy
- **Cons**: Slightly more complex env variable setup
- **URL**: https://www.netlify.com

#### GitHub Pages
- **Pros**: Free, integrated with GitHub
- **Cons**: Static only (can't configure env vars easily)
- **URL**: https://pages.github.com

#### Cloudflare Pages
- **Pros**: Global CDN, unlimited bandwidth
- **Cons**: More complex setup
- **URL**: https://pages.cloudflare.com

---

## Local Development

### Environment Variables

For local development, create a `.env.local` file (this file is git-ignored):

```bash
# Copy from .env.example
cp .env.example .env.local
```

Edit `.env.local`:
```bash
# Use local backend
VITE_API_BASE_URL=http://localhost:3001/api
PORT=3001
```

### Running Locally

```bash
# Install dependencies
npm install

# Start both frontend and backend
npm run dev
```

Open http://localhost:3000

### Running Frontend and Backend Separately

**Terminal 1** (Backend):
```bash
npm run server
```

**Terminal 2** (Frontend):
```bash
npm run client
```

---

## Troubleshooting

### Issue: "Failed to load stocks"

**Symptom**: Frontend shows error message on load

**Possible Causes**:
1. Backend URL is incorrect in Vercel environment variables
2. Backend is not deployed or crashed
3. CORS issue (unlikely with our setup)

**Solutions**:
1. **Check Vercel env variable**:
   - Go to Vercel dashboard → Settings → Environment Variables
   - Verify `VITE_API_BASE_URL` is correct
   - Must end with `/api`
   - Must start with `https://` (not `http://`)

2. **Check backend is running**:
   - Visit `https://YOUR-BACKEND.onrender.com/api/stocks`
   - Should return JSON array of stocks
   - If it shows "Service Unavailable", backend crashed - check Render logs

3. **Redeploy frontend**:
   - Go to Vercel dashboard → Deployments
   - Click "..." → "Redeploy"

---

### Issue: Backend is slow on first load

**Symptom**: Takes 30-60 seconds for first request

**Cause**: Render free tier puts services to sleep after 15 minutes of inactivity

**Solutions**:
1. **Accept it** - Free tier limitation
2. **Upgrade to paid tier** ($7/month for always-on)
3. **Use Railway instead** - Better free tier with less frequent sleeping
4. **Add uptime monitor** - Services like UptimeRobot ping your app every 5 minutes to keep it awake

---

### Issue: "CORS Error" in console

**Symptom**: Console shows "blocked by CORS policy"

**Cause**: Backend not allowing requests from your frontend domain

**Solution**:
The backend already has `cors()` enabled for all origins. If you still see this:

1. Check backend logs on Render
2. Verify backend URL doesn't have typos
3. Make sure you're using `https://` not `http://`

---

### Issue: Environment variable not updating

**Symptom**: Changed env variable in Vercel but app still uses old value

**Cause**: Vercel caches builds

**Solution**:
1. Go to Vercel dashboard → Deployments
2. Click "..." on latest deployment → "Redeploy"
3. Check "Use existing Build Cache" is **unchecked**
4. Click "Redeploy"

---

### Issue: Deployment fails with "Build failed"

**Check Vercel build logs**:
1. Look for errors related to:
   - Missing dependencies → Run `npm install` locally to verify
   - Syntax errors → Check your code changes
   - Environment variables → May need to set during build

**Check Render build logs**:
1. Look for:
   - Node version issues → Render uses Node 18+ by default
   - Missing dependencies → Should auto-install
   - Port binding issues → Make sure server uses `process.env.PORT`

---

## Cost Breakdown

### Free Tier Limits

| Platform | Service | Free Tier | Limits |
|----------|---------|-----------|--------|
| **Vercel** | Frontend | ✅ Free forever | 100 GB bandwidth/month, Unlimited projects |
| **Render** | Backend | ✅ Free | 750 hours/month, Sleeps after 15 min inactivity |
| **Yahoo Finance** | API | ✅ Free | No authentication required, rate limits apply |

### Paid Upgrades (Optional)

| Platform | Plan | Cost | Benefits |
|----------|------|------|----------|
| **Vercel** | Pro | $20/month | Team features, analytics, more bandwidth |
| **Render** | Starter | $7/month | Always-on, no sleeping, better performance |

**For this portfolio project**: Free tier is more than sufficient!

---

## Next Steps

After successful deployment:

1. ✅ Add live demo link to your portfolio
2. ✅ Update README.md with deployment badges
3. ✅ Share on LinkedIn with your Vercel URL
4. ✅ Add to resume under "Deployed Projects"
5. ✅ Set up auto-deploy (already enabled by default!)

---

## Auto-Deployment

Both Vercel and Render are configured for auto-deployment:

- **Every push to `main` branch** → Triggers new deployment
- **Pull requests** → Vercel creates preview deployments
- **Rollback** → Easy one-click rollback in dashboard

### Disable Auto-Deploy

**Vercel**:
1. Project Settings → Git → Production Branch
2. Uncheck "Auto-deploy"

**Render**:
1. Service Settings → Build & Deploy
2. Change "Auto-Deploy" to "No"

---

## Support

If you encounter issues not covered here:

1. **Check logs**:
   - Vercel: Dashboard → Deployments → Click deployment → View Function Logs
   - Render: Dashboard → Logs tab

2. **Verify configuration**:
   - Compare your setup with this guide step-by-step
   - Check environment variables are set correctly

3. **Test locally first**:
   - If it doesn't work locally, it won't work deployed
   - Run `npm run dev` and verify everything works

---

## Summary Checklist

Before going live, verify:

- [ ] Backend deployed to Render
- [ ] Backend URL accessible (try `/api/stocks`)
- [ ] Frontend deployed to Vercel
- [ ] Environment variable set in Vercel (`VITE_API_BASE_URL`)
- [ ] Frontend can fetch stock list
- [ ] Frontend can fetch signals for each stock
- [ ] Both platforms set to auto-deploy
- [ ] README.md updated with live URLs
- [ ] Tested on desktop browser
- [ ] Tested on mobile browser (optional)

---

## Congratulations!

Your Stock Signal app is now live and accessible worldwide! 🎉

Share your deployment:
- **Portfolio**: Add the live demo link
- **LinkedIn**: Post about your deployment experience
- **Resume**: List under "Deployed Projects"
- **GitHub**: Update README with live demo badge

---

**Deployed with ❤️ using Vercel and Render**
