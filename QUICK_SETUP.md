# Quick MongoDB Setup

## Your Connection String Fix

### ❌ Current (Missing Database Name):
```
mongodb+srv://khanadnanpathan186_db_user:DEWSkPXhTSl9fmOx@food-dash.ubgns21.mongodb.net/?appName=food-dash
```

### ✅ Correct Connection String:
```
mongodb+srv://khanadnanpathan186_db_user:DEWSkPXhTSl9fmOx@food-dash.ubgns21.mongodb.net/menufy?retryWrites=true&w=majority
```

**What changed:**
- Added `/menufy` after `.net` (database name)
- Changed query string to `?retryWrites=true&w=majority`

---

## Steps to Fix:

### 1. Update .env File

Update your `.env` file in the root directory:

```env
MONGODB_URI=mongodb+srv://khanadnanpathan186_db_user:DEWSkPXhTSl9fmOx@food-dash.ubgns21.mongodb.net/menufy?retryWrites=true&w=majority
PORT=5000
```

### 2. Verify MongoDB Atlas Settings

1. **Network Access** (IMPORTANT):
   - Go to: https://cloud.mongodb.com → Network Access
   - Click "Add IP Address"
   - Select "Allow Access from Anywhere" (0.0.0.0/0)
   - Click "Confirm"

2. **Database** (NOT REQUIRED):
   - You don't need to create database or collection manually
   - MongoDB will create `menufy` database automatically
   - Collection `feedbacks` will be created automatically on first save

### 3. Test Connection

```bash
npm run server
```

**You should see:**
```
✅ Connected to MongoDB successfully
📊 Database: menufy
📝 Collection: feedbacks (will be created automatically on first save)
```

### 4. Test Feedback Submission

1. Start frontend: `npm run dev`
2. Go to feedback section
3. Submit a test feedback
4. Check server console - you should see:
   ```
   📝 Received feedback submission: {...}
   ✅ Feedback saved successfully: [id]
   ```

### 5. Verify in MongoDB Atlas

1. Go to: https://cloud.mongodb.com → Browse Collections
2. Click your cluster: `food-dash`
3. You should see database: `menufy`
4. Click on `menufy` → collection: `feedbacks`
5. You should see your feedback documents there!

---

## Common Issues:

### Issue 1: Connection Error
**Error:** `MongoServerError: IP not whitelisted`
**Fix:** Add your IP (0.0.0.0/0) in Network Access

### Issue 2: Authentication Failed
**Error:** `MongoServerError: Authentication failed`
**Fix:** Check username/password in connection string

### Issue 3: No Data Saved
**Check:**
- Server console shows "Feedback saved successfully"
- MongoDB Atlas → Browse Collections → menufy → feedbacks
- Collection name is `feedbacks` (plural), not `feedback`

---

## Collection Name Note:

- **Model:** `Feedback` (singular)
- **Collection:** `feedbacks` (plural, auto-created by Mongoose)
- **Don't create manually** - it's created automatically!

---

## Test Commands:

```bash
# Terminal 1: Backend
npm run server

# Terminal 2: Frontend
npm run dev
```

Then visit: http://localhost:5173 and submit feedback!

