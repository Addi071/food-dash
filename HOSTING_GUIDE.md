# Free Hosting Guide for Menufy

## Recommended Free Hosting Stack

### 🎯 Best Combination:
- **Frontend**: Vercel or Netlify (Easiest)
- **Backend**: Render or Railway (Free tier available)
- **Database**: MongoDB Atlas (Free tier - 512MB)

---

## Option 1: Vercel (Frontend) + Render (Backend) + MongoDB Atlas

### Step 1: Host MongoDB on MongoDB Atlas (FREE)

1. Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Sign up for free account
3. Create a free cluster (M0 - Free tier)
4. Create a database user (username/password)
5. Whitelist IP: Click "Add IP Address" → "Allow Access from Anywhere" (0.0.0.0/0)
6. Get connection string:
   - Click "Connect" → "Connect your application"
   - Copy connection string: `mongodb+srv://username:password@cluster.mongodb.net/menufy`
   - Replace `<password>` with your actual password

### Step 2: Host Backend on Render (FREE)

1. Go to [Render](https://render.com)
2. Sign up with GitHub
3. Create a new "Web Service"
4. Connect your GitHub repository
5. Settings:
   - **Name**: menufy-backend (or any name)
   - **Environment**: Node
   - **Build Command**: (leave empty or `npm install`)
   - **Start Command**: `node server/index.js`
   - **Root Directory**: (leave empty)
6. Add Environment Variables:
   - `MONGODB_URI`: Your MongoDB Atlas connection string
   - `PORT`: `5000` (or leave empty, Render auto-assigns)
   - `NODE_ENV`: `production`
7. Click "Create Web Service"
8. Wait for deployment (5-10 minutes)
9. Copy your backend URL: `https://your-app-name.onrender.com`

### Step 3: Host Frontend on Vercel (FREE)

1. Go to [Vercel](https://vercel.com)
2. Sign up with GitHub
3. Click "Add New Project"
4. Import your GitHub repository
5. Configure:
   - **Framework Preset**: Vite
   - **Root Directory**: `./`
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
6. Add Environment Variable:
   - `VITE_API_URL`: `https://your-app-name.onrender.com`
7. Click "Deploy"
8. Your site will be live at: `https://your-project.vercel.app`

---

## Option 2: Netlify (Frontend) + Railway (Backend) + MongoDB Atlas

### Backend on Railway:

1. Go to [Railway](https://railway.app)
2. Sign up with GitHub
3. Click "New Project" → "Deploy from GitHub repo"
4. Select your repository
5. Add Environment Variables:
   - `MONGODB_URI`: Your MongoDB Atlas connection string
   - `PORT`: `5000`
6. Railway auto-detects Node.js and deploys
7. Copy your backend URL

### Frontend on Netlify:

1. Go to [Netlify](https://netlify.com)
2. Sign up with GitHub
3. Click "Add new site" → "Import an existing project"
4. Select your repository
5. Build settings:
   - **Build command**: `npm run build`
   - **Publish directory**: `dist`
6. Add Environment Variable:
   - `VITE_API_URL`: Your Railway backend URL
7. Click "Deploy site"

---

## Option 3: All-in-One on Render (Frontend + Backend)

### Deploy Backend (Same as Option 1, Step 2)

### Deploy Frontend on Render:

1. Go to Render Dashboard
2. Create a new "Static Site"
3. Connect GitHub repository
4. Settings:
   - **Name**: menufy-frontend
   - **Build Command**: `npm run build`
   - **Publish Directory**: `dist`
5. Add Environment Variable:
   - `VITE_API_URL`: Your backend Render URL
6. Deploy

---

## Important Configuration Updates

### Update Backend CORS for Production:

Edit `server/index.js`:

```javascript
// Update CORS to allow your frontend domain
app.use(cors({
  origin: [
    'https://your-frontend.vercel.app',
    'https://your-frontend.netlify.app',
    'http://localhost:5173' // Keep for local development
  ],
  credentials: true
}));
```

Or allow all origins (less secure but easier):
```javascript
app.use(cors({
  origin: '*',
  credentials: true
}));
```

### Update Frontend API URL:

The frontend will use `VITE_API_URL` environment variable in production.

---

## Quick Deploy Checklist

### Before Deploying:

- [ ] MongoDB Atlas cluster created and connection string ready
- [ ] Backend environment variables set (MONGODB_URI, PORT)
- [ ] Frontend environment variable set (VITE_API_URL)
- [ ] CORS configured in backend for frontend domain
- [ ] Test locally: `npm run dev:all`

### After Deploying:

- [ ] Test backend health: `https://your-backend.onrender.com/api/health`
- [ ] Test frontend: Visit your frontend URL
- [ ] Submit a test feedback
- [ ] Check MongoDB Atlas to verify data is saved
- [ ] Check browser console for any errors

---

## Free Tier Limits

### MongoDB Atlas:
- 512MB storage
- Shared RAM
- Unlimited collections
- ✅ Perfect for small to medium apps

### Render:
- 750 hours/month free
- Sleeps after 15 min inactivity (wakes on request)
- Free SSL certificate
- ✅ Good for backend APIs

### Vercel:
- Unlimited deployments
- 100GB bandwidth/month
- Free SSL
- ✅ Best for frontend

### Railway:
- $5 free credit/month
- Pay-as-you-go after
- ✅ Good alternative to Render

---

## Troubleshooting

### Backend not responding:
- Check Render/Railway logs
- Verify MongoDB connection string
- Check environment variables

### CORS errors:
- Update CORS in backend to include frontend URL
- Check browser console for specific error

### Frontend can't connect to backend:
- Verify `VITE_API_URL` is set correctly
- Check backend is running (visit health endpoint)
- Check CORS settings

---

## Recommended: Vercel + Render + MongoDB Atlas

**Why this combination:**
- ✅ Easiest setup
- ✅ Best free tier limits
- ✅ Fast deployments
- ✅ Great documentation
- ✅ Automatic SSL certificates
- ✅ GitHub integration

---

## Quick Start Commands

### Local Testing:
```bash
# Terminal 1 - Backend
npm run server

# Terminal 2 - Frontend  
npm run dev
```

### Production Build:
```bash
# Build frontend
npm run build

# Test production build locally
npm run preview
```

