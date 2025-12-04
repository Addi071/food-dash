# How to Start the Server

## Issue: Feedback Not Submitting

If feedback is not getting submitted, it's likely because:
1. **Backend server is not running** - Most common issue
2. **MongoDB is not connected** - Check MongoDB connection
3. **Port 5000 is already in use** - Change port in .env

## Quick Fix Steps:

### Step 1: Check if Server is Running
Open a new terminal and run:
```bash
npm run server
```

You should see:
```
Connected to MongoDB
Server is running on port 5000
```

### Step 2: If MongoDB Connection Fails

**For Local MongoDB:**
- Make sure MongoDB is installed and running
- Check if MongoDB service is started:
  - Windows: Open Services and look for "MongoDB"
  - Or run: `mongod` in a terminal

**For MongoDB Atlas (Cloud):**
- Update `.env` file with your Atlas connection string:
  ```
  MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/menufy
  ```

### Step 3: Run Both Frontend and Backend

**Option A: Run separately (Recommended for debugging)**

Terminal 1 (Backend):
```bash
npm run server
```

Terminal 2 (Frontend):
```bash
npm run dev
```

**Option B: Run together**
```bash
npm run dev:all
```

### Step 4: Test the API

Open browser and go to: `http://localhost:5000/api/health`

You should see:
```json
{"status":"OK","message":"Server is running"}
```

### Step 5: Check Browser Console

Open browser DevTools (F12) and check Console tab for:
- Any error messages
- API request logs
- Connection errors

## Common Errors:

1. **"Failed to fetch"** - Backend server is not running
2. **"MongoDB connection error"** - MongoDB is not connected
3. **"Port 5000 already in use"** - Change PORT in .env file

## Debug Checklist:

- [ ] Backend server is running (`npm run server`)
- [ ] MongoDB is connected (check server console)
- [ ] Frontend is running (`npm run dev`)
- [ ] .env file exists in root directory
- [ ] MONGODB_URI is correct in .env
- [ ] No errors in browser console (F12)
- [ ] No errors in server console




use the favicons inside the public folder for website and also add section to showcase demo websites we had already hosted some where in first half of website and url of demo websites are 1) @https://qr-ordering-eta.vercel.app/  2) @https://menu-card-gray.vercel.app/ 