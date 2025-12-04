# Menufy - Restaurant Menu Website

A modern restaurant menu website with feedback system and WhatsApp integration.

## Features

- Static menu website
- WhatsApp ordering integration
- Feedback system with MongoDB storage
- Responsive design

## Setup Instructions

### Prerequisites

- Node.js (v16 or higher)
- MongoDB (local or MongoDB Atlas)

### Installation

1. Install dependencies:
```bash
npm install
```

2. Set up MongoDB:
   - For local MongoDB: Make sure MongoDB is running on `mongodb://localhost:27017`
   - For MongoDB Atlas: Get your connection string from MongoDB Atlas

3. Create environment file:
   - Create a `.env` file in the `server` directory (or root)
   - Add your MongoDB connection string:
   ```
   MONGODB_URI=mongodb://localhost:27017/menufy
   # OR for MongoDB Atlas:
   # MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/menufy
   PORT=5000
   ```

4. Create frontend environment file (optional):
   - Create a `.env` file in the root directory
   - Add your API URL:
   ```
   VITE_API_URL=http://localhost:5000
   ```

### Running the Application

#### Option 1: Run both frontend and backend together
```bash
npm run dev:all
```

#### Option 2: Run separately

**Terminal 1 - Backend:**
```bash
npm run server
```

**Terminal 2 - Frontend:**
```bash
npm run dev
```

The frontend will be available at `http://localhost:5173`
The backend API will be available at `http://localhost:5000`

## API Endpoints

- `GET /api/feedbacks` - Get all feedbacks
- `POST /api/feedbacks` - Create new feedback
- `GET /api/health` - Health check

## Project Structure

```
├── server/
│   └── index.js          # Backend server with MongoDB
├── src/
│   ├── App.jsx           # Main React component
│   ├── main.jsx          # React entry point
│   └── index.css         # Styles
└── package.json
```

## Technologies Used

- React
- Express.js
- MongoDB (Mongoose)
- Vite
- CSS3

