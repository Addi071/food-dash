# Fix MongoDB Atlas Connection

## Problem
Feedback is being stored in local MongoDB instead of MongoDB Atlas.

## Solution

### 1. Update Your .env File

Make sure your `.env` file in the root directory has the correct MongoDB Atlas connection string:

```env
MONGODB_URI=mongodb+srv://khanadnanpathan186_db_user:DEWSkPXhTSl9fmOx@food-dash.ubgns21.mongodb.net/food-dash?retryWrites=true&w=majority
PORT=5000
```

**Important:**
- Must start with `mongodb+srv://` (MongoDB Atlas)
- Must include database name: `/food-dash`
- Must have proper query parameters: `?retryWrites=true&w=majority`

### 2. Verify MongoDB Atlas Settings

#### A. Network Access (CRITICAL)
1. Go to: https://cloud.mongodb.com
2. Click "Network Access" in left menu
3. Click "Add IP Address"
4. Click "Allow Access from Anywhere" (0.0.0.0/0)
5. Click "Confirm"

#### B. Database User
1. Go to "Database Access"
2. Verify user: `khanadnanpathan186_db_user`
3. Make sure password is correct: `DEWSkPXhTSl9fmOx`

### 3. Stop Local MongoDB (If Running)

If you have local MongoDB running, stop it to avoid confusion:

**Windows:**
```powershell
# Stop MongoDB service
Stop-Service MongoDB
```

**Or check if it's running:**
```powershell
Get-Service MongoDB
```

### 4. Test Connection

1. Start your server:
```bash
npm run server
```

2. You should see:
```
🔗 Attempting to connect to MongoDB Atlas...
✅ Connected to MongoDB Atlas successfully!
📊 Database: food-dash
📝 Collection: feedbacks (will be created automatically on first save)
🌐 Cloud: MongoDB Atlas
```

3. If you see errors, check:
   - Connection string format in .env
   - IP whitelist in MongoDB Atlas
   - Username/password correctness

### 5. Verify Feedback is Stored in Atlas

1. Submit a feedback from your website
2. Go to MongoDB Atlas → Browse Collections
3. Select cluster: `food-dash`
4. Select database: `food-dash`
5. Select collection: `feedbacks`
6. You should see your feedback there!

### 6. Common Issues

#### Issue: "MongoServerError: IP not whitelisted"
**Solution:** Add your IP to MongoDB Atlas Network Access (0.0.0.0/0)

#### Issue: "MongoServerError: Authentication failed"
**Solution:** Check username and password in connection string

#### Issue: Still connecting to local MongoDB
**Solution:**
- Make sure `.env` file has `mongodb+srv://` (not `mongodb://`)
- Stop local MongoDB service
- Restart your server

#### Issue: "MONGODB_URI is not set"
**Solution:** Create `.env` file in root directory with MONGODB_URI

---

## Quick Checklist

- [ ] .env file has MongoDB Atlas connection string (starts with mongodb+srv://)
- [ ] Connection string includes database name: `/food-dash`
- [ ] MongoDB Atlas Network Access allows your IP (0.0.0.0/0)
- [ ] Username and password are correct
- [ ] Local MongoDB is stopped (if installed)
- [ ] Server shows "Connected to MongoDB Atlas successfully!"

---

## Your Correct Connection String

```env
MONGODB_URI=mongodb+srv://khanadnanpathan186_db_user:DEWSkPXhTSl9fmOx@food-dash.ubgns21.mongodb.net/food-dash?retryWrites=true&w=majority
```

Copy this exactly into your `.env` file!

