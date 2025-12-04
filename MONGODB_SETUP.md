# MongoDB Atlas Setup Guide

## Your MongoDB Atlas Connection String

### Current Connection String (Incorrect):
```
mongodb+srv://khanadnanpathan186_db_user:DEWSkPXhTSl9fmOx@food-dash.ubgns21.mongodb.net/?appName=food-dash
```

### Correct Connection String (Add database name):
```
mongodb+srv://khanadnanpathan186_db_user:DEWSkPXhTSl9fmOx@food-dash.ubgns21.mongodb.net/menufy?retryWrites=true&w=majority
```

**Changes made:**
- Added `/menufy` after `.net` (this is your database name)
- Replaced `?appName=food-dash` with `?retryWrites=true&w=majority`

---

## Setup Steps:

### 1. Update Your .env File

Create or update `.env` file in the root directory:

```env
MONGODB_URI=mongodb+srv://khanadnanpathan186_db_user:DEWSkPXhTSl9fmOx@food-dash.ubgns21.mongodb.net/menufy?retryWrites=true&w=majority
PORT=5000
```

### 2. Verify MongoDB Atlas Settings

1. **Database Access:**
   - Go to MongoDB Atlas → Database Access
   - Verify your user `khanadnanpathan186_db_user` exists
   - Make sure password is correct: `DEWSkPXhTSl9fmOx`

2. **Network Access:**
   - Go to MongoDB Atlas → Network Access
   - Click "Add IP Address"
   - Click "Allow Access from Anywhere" (0.0.0.0/0)
   - Or add your specific IP address

3. **Database:**
   - You don't need to create the database manually
   - MongoDB will create it automatically when you first save data
   - The database name will be: `menufy`
   - The collection name will be: `feedbacks` (auto-created, plural)

### 3. Test Connection

```bash
# Start the server
npm run server
```

You should see:
```
✅ Connected to MongoDB successfully
📊 Database: menufy
📝 Collection: feedbacks (will be created automatically)
```

### 4. Troubleshooting

**If you see connection errors:**

1. **Check IP Whitelist:**
   - MongoDB Atlas → Network Access
   - Make sure `0.0.0.0/0` is added (allows all IPs)

2. **Check Connection String:**
   - Must include database name: `/menufy`
   - Format: `mongodb+srv://username:password@cluster/database?options`

3. **Check Password:**
   - Make sure password doesn't have special characters that need URL encoding
   - If password has `@`, `#`, etc., you may need to URL encode them

4. **Check User Permissions:**
   - Database Access → Make sure user has "Read and write to any database" permission

---

## Collection Name

- **Model Name:** `Feedback`
- **Collection Name:** `feedbacks` (automatically pluralized by Mongoose)
- **You don't need to create it manually** - it will be created when first feedback is saved

---

## Verify Data is Saved

After submitting feedback:

1. Go to MongoDB Atlas → Browse Collections
2. Select your cluster
3. Select database: `menufy`
4. Select collection: `feedbacks`
5. You should see your feedback documents there

---

## Common Issues:

### Issue: "MongoServerError: Authentication failed"
**Solution:** Check username and password in connection string

### Issue: "MongoServerError: IP not whitelisted"
**Solution:** Add your IP to Network Access (or use 0.0.0.0/0)

### Issue: Data not appearing
**Solution:** 
- Check collection name is `feedbacks` (plural)
- Check database name is `menufy`
- Check server logs for errors

