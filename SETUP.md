# Setup Guide for MongoDB Feedback System

## Quick Start

### Step 1: Install Dependencies
```bash
npm install
```

### Step 2: Set Up MongoDB

#### Option A: Local MongoDB
1. Install MongoDB on your machine
2. Start MongoDB service
3. MongoDB will run on `mongodb://localhost:27017`

#### Option B: MongoDB Atlas (Cloud)
1. Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create a free cluster
3. Get your connection string
4. It will look like: `mongodb+srv://username:password@cluster.mongodb.net/menufy`

### Step 3: Configure Environment Variables

Create a `.env` file in the root directory:
```env
# For local MongoDB
MONGODB_URI=mongodb://localhost:27017/menufy

# OR for MongoDB Atlas
# MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/menufy

PORT=5000
```

**Note:** The server will look for `.env` in the root directory. If you prefer to keep it in the `server` folder, update the `dotenv.config()` path in `server/index.js`.

### Step 4: Run the Application

#### Development Mode (Both Frontend & Backend)
```bash
npm run dev:all
```

#### Or Run Separately:

**Terminal 1 - Backend Server:**
```bash
npm run server
```

**Terminal 2 - Frontend:**
```bash
npm run dev
```

### Step 5: Test the Setup

1. Open your browser to `http://localhost:5173`
2. Scroll to the Feedback section
3. Submit a test feedback
4. Check if it appears in the "Recent Feedback" section
5. Verify in MongoDB that the feedback was saved

## Troubleshooting

### MongoDB Connection Issues

**Error: "MongoDB connection error"**
- Make sure MongoDB is running (if using local)
- Check your connection string in `.env`
- For MongoDB Atlas, ensure your IP is whitelisted

### API Not Working

**Error: "Failed to fetch feedbacks"**
- Make sure the backend server is running on port 5000
- Check browser console for CORS errors
- Verify the API URL in your environment variables

### Port Already in Use

If port 5000 is already in use:
1. Change `PORT=5000` to another port in `.env`
2. Update `VITE_API_URL` in frontend `.env` if needed

## Production Deployment

For production:
1. Set `VITE_API_URL` to your production API URL
2. Update CORS settings in `server/index.js` to allow your domain
3. Use environment variables for MongoDB connection
4. Build the frontend: `npm run build`

## API Endpoints

- `GET /api/feedbacks` - Fetch all feedbacks (latest 10)
- `POST /api/feedbacks` - Create new feedback
- `GET /api/health` - Health check

### Example POST Request:
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "message": "Great service!",
  "rating": 5
}
```

