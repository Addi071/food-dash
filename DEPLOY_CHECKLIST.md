# Deployment Checklist

## Pre-Deployment Steps

### 1. Update Environment Variables

**Backend (.env or Render/Railway dashboard):**
```
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/menufy
PORT=5000
NODE_ENV=production
FRONTEND_URL=https://your-frontend.vercel.app
```

**Frontend (Vercel/Netlify dashboard):**
```
VITE_API_URL=https://your-backend.onrender.com
```

### 2. CORS Configuration

**Note:** The backend already has CORS configured to allow all origins in production. No code changes needed! The `server/index.js` uses `app.use(cors())` which allows all origins by default.

If you need to restrict CORS later, you can update `server/index.js`:
```javascript
app.use(cors({
  origin: ['https://your-frontend.vercel.app', 'http://localhost:5173']
}));
```

### 3. Test Locally

```bash
# Test backend
npm run server

# Test frontend (in another terminal)
npm run dev

# Test production build
npm run build
npm run preview
```

### 4. Push to GitHub

```bash
git add .
git commit -m "Ready for deployment"
git push origin main
```

---

## Deployment Steps

### Step 1: MongoDB Atlas (5 minutes)

1. ✅ Create account at mongodb.com/cloud/atlas
2. ✅ Create free cluster (M0)
3. ✅ Create database user
4. ✅ Whitelist IP (0.0.0.0/0 for all)
5. ✅ Get connection string
6. ✅ Test connection locally

### Step 2: Backend on Render (10 minutes)

1. ✅ Sign up at render.com
2. ✅ Connect GitHub
3. ✅ Create Web Service
4. ✅ Select repository
5. ✅ Set environment variables:
   - `MONGODB_URI`
   - `PORT=5000`
   - `NODE_ENV=production`
6. ✅ Deploy
7. ✅ Copy backend URL
8. ✅ Test: `https://your-backend.onrender.com/api/health`

### Step 3: Frontend on Vercel (5 minutes)

1. ✅ Sign up at vercel.com
2. ✅ Import GitHub repository
3. ✅ Set environment variable:
   - `VITE_API_URL=https://your-backend.onrender.com`
4. ✅ Deploy
5. ✅ Test frontend URL

---

## Post-Deployment Testing

### Backend Tests:
- [ ] Health check: `https://your-backend.onrender.com/api/health`
- [ ] Get feedbacks: `https://your-backend.onrender.com/api/feedbacks`
- [ ] Check server logs for errors

### Frontend Tests:
- [ ] Visit frontend URL
- [ ] Check browser console (F12) for errors
- [ ] Submit test feedback
- [ ] Verify feedback appears in Success Stories
- [ ] Check MongoDB Atlas to confirm data saved

### Common Issues:
- [ ] CORS errors → Backend already allows all origins, but check if needed
- [ ] API not connecting → Check VITE_API_URL is set correctly in Vercel
- [ ] MongoDB connection failed → Check connection string in Render
- [ ] Backend sleeping → Render free tier sleeps after 15 min (first request wakes it up)
- [ ] Health check popup showing "sleeping" → Make sure VITE_API_URL points to your Render backend URL

---

## Quick Links

- **MongoDB Atlas**: https://www.mongodb.com/cloud/atlas
- **Render**: https://render.com
- **Vercel**: https://vercel.com
- **Netlify**: https://netlify.com
- **Railway**: https://railway.app

---

## Estimated Time: 20-30 minutes total

Good luck with your deployment! 🚀

