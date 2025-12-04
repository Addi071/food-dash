// import express from 'express';
// import mongoose from 'mongoose';
// import cors from 'cors';
// import dotenv from 'dotenv';
// import { fileURLToPath } from 'url';
// import { dirname, join } from 'path';

// const __filename = fileURLToPath(import.meta.url);
// const __dirname = dirname(__filename);

// // Load .env from root directory
// dotenv.config({ path: join(__dirname, '..', '.env') });

// const app = express();
// const PORT = process.env.PORT || 5000;

// // Middleware
// // CORS configuration - allow frontend domains
// const allowedOrigins = [
//   'http://localhost:5173',
//   'http://localhost:3000',
//   process.env.FRONTEND_URL,
//   // Add your production frontend URLs here when deploying
// ].filter(Boolean); // Remove undefined values

// app.use(cors({
//   origin: function (origin, callback) {
//     // Allow requests with no origin (mobile apps, Postman, etc.) or in development
//     if (!origin || process.env.NODE_ENV !== 'production') {
//       return callback(null, true);
//     }
    
//     // In production, check if origin is allowed
//     if (allowedOrigins.length === 0 || allowedOrigins.indexOf(origin) !== -1) {
//       callback(null, true);
//     } else {
//       // For now, allow all origins in production (you can restrict this later)
//       callback(null, true);
//     }
//   },
//   credentials: true
// }));
// app.use(express.json());

// // MongoDB connection - FORCE MongoDB Atlas only
// const MONGODB_URI = process.env.MONGODB_URI;

// if (!MONGODB_URI) {
//   console.error('❌ MONGODB_URI is not set in environment variables!');
//   console.error('💡 Please set MONGODB_URI in your .env file');
//   console.error('💡 It should be a MongoDB Atlas connection string (starts with mongodb+srv://)');
//   process.exit(1);
// }

// // Validate that it's MongoDB Atlas (not local MongoDB)
// if (!MONGODB_URI.trim().startsWith('mongodb+srv://')) {
//   console.error('❌ ERROR: Connection string must be MongoDB Atlas (mongodb+srv://)');
//   console.error('❌ Local MongoDB connections are not allowed');
//   console.error('💡 Please use your MongoDB Atlas connection string');
//   process.exit(1);
// }

// // Ensure database name is in the connection string
// let connectionURI = MONGODB_URI.trim();
// const databaseName = 'food-dash';

// // Check if database name is already in the URI (between / and ?)
// const dbMatch = connectionURI.match(/mongodb\+srv:\/\/[^@]+@[^/]+\/([^/?]+)/);
// const hasDatabaseName = dbMatch && dbMatch[1] && dbMatch[1] !== '';

// if (!hasDatabaseName) {
//   // No database name in URI, add it
//   // Handle different URI formats
//   if (connectionURI.includes('/?')) {
//     // Format: ...net/?appName=...
//     connectionURI = connectionURI.replace('/?', `/${databaseName}?`);
//   } else if (connectionURI.includes('?') && !connectionURI.includes('/')) {
//     // Format: ...net?appName=... (no slash before ?)
//     connectionURI = connectionURI.replace('?', `/${databaseName}?`);
//   } else if (connectionURI.endsWith('/')) {
//     // Format: ...net/
//     connectionURI = connectionURI + databaseName;
//   } else if (!connectionURI.includes('/')) {
//     // Format: ...net (no slash at all)
//     connectionURI = connectionURI + '/' + databaseName;
//   } else {
//     // Has slash but might be empty database name
//     connectionURI = connectionURI.replace(/\/$/, `/${databaseName}`);
//   }
  
//   // Replace appName or add proper query parameters
//   if (connectionURI.includes('appName')) {
//     connectionURI = connectionURI.replace(/[?&]appName=[^&]*/, '');
//     if (!connectionURI.includes('?')) {
//       connectionURI = connectionURI + '?retryWrites=true&w=majority';
//     } else {
//       connectionURI = connectionURI + '&retryWrites=true&w=majority';
//     }
//   } else if (!connectionURI.includes('retryWrites')) {
//     // Add query parameters if missing
//     if (connectionURI.includes('?')) {
//       connectionURI = connectionURI + '&retryWrites=true&w=majority';
//     } else {
//       connectionURI = connectionURI + '?retryWrites=true&w=majority';
//     }
//   }
// }

// console.log('🔗 Attempting to connect to MongoDB Atlas...');
// console.log('📊 Connection URI (password hidden):', connectionURI.replace(/\/\/[^:]+:[^@]+@/, '//****:****@')); // Hide password
// console.log('📝 Database name:', databaseName);

// mongoose.connect(connectionURI, {
//   useNewUrlParser: true,
//   useUnifiedTopology: true,
// })
// .then(() => {
//   console.log('✅ Connected to MongoDB Atlas successfully!');
//   console.log('📊 Database: food-dash');
//   console.log('📝 Collection: feedbacks (will be created automatically on first save)');
//   console.log('🌐 Cloud: MongoDB Atlas');
// })
// .catch((error) => {
//   console.error('❌ MongoDB Atlas connection error:', error.message);
//   console.error('');
//   console.error('🔧 Troubleshooting steps:');
//   console.error('   1. Verify your connection string in .env file');
//   console.error('   2. Check format: mongodb+srv://user:pass@cluster/database?options');
//   console.error('   3. Verify your IP is whitelisted in MongoDB Atlas Network Access');
//   console.error('      → Go to: https://cloud.mongodb.com → Network Access');
//   console.error('      → Add IP: 0.0.0.0/0 (allow all)');
//   console.error('   4. Check username and password in connection string');
//   console.error('   5. Database name should be: food-dash');
//   console.error('   6. Make sure you are using MongoDB Atlas (mongodb+srv://) not local MongoDB');
//   console.error('');
//   console.error('📋 Full error details:', error);
// });

// // Feedback Schema
// const feedbackSchema = new mongoose.Schema({
//   name: {
//     type: String,
//     required: true
//   },
//   email: {
//     type: String,
//     required: true
//   },
//   message: {
//     type: String,
//     required: true
//   },
//   rating: {
//     type: Number,
//     required: true,
//     min: 1,
//     max: 5
//   },
//   date: {
//     type: Date,
//     default: Date.now
//   }
// }, {
//   timestamps: true
// });

// // Create model - Mongoose will create collection named 'feedbacks' (plural, lowercase)
// const Feedback = mongoose.model('Feedback', feedbackSchema, 'feedbacks');

// // API Routes

// // Get all feedbacks
// app.get('/api/feedbacks', async (req, res) => {
//   try {
//     // Get total count of all feedbacks
//     const totalCount = await Feedback.countDocuments();
    
//     // Get latest 9 feedbacks for display
//     const feedbacks = await Feedback.find()
//       .sort({ createdAt: -1 })
//       .limit(9) // Get latest 9 feedbacks
//       .lean(); // Convert to plain JavaScript objects
    
//     // Format dates for frontend
//     const formattedFeedbacks = feedbacks.map(feedback => ({
//       ...feedback,
//       date: new Date(feedback.createdAt).toLocaleDateString()
//     }));
    
//     // Return feedbacks with total count
//     res.json({
//       feedbacks: formattedFeedbacks,
//       totalCount: totalCount,
//       displayedCount: formattedFeedbacks.length,
//       remainingCount: Math.max(0, totalCount - formattedFeedbacks.length)
//     });
//   } catch (error) {
//     console.error('Error fetching feedbacks:', error);
//     res.status(500).json({ error: 'Failed to fetch feedbacks' });
//   }
// });

// // Create new feedback
// app.post('/api/feedbacks', async (req, res) => {
//   try {
//     console.log('📝 Received feedback submission:', req.body);
//     const { name, email, message, rating } = req.body;

//     if (!name || !email || !message || !rating) {
//       console.error('❌ Missing required fields');
//       return res.status(400).json({ error: 'All fields are required' });
//     }

//     const feedback = new Feedback({
//       name,
//       email,
//       message,
//       rating: parseInt(rating)
//     });

//     const savedFeedback = await feedback.save();
//     console.log('✅ Feedback saved successfully:', savedFeedback._id);
//     res.status(201).json(savedFeedback);
//   } catch (error) {
//     console.error('❌ Error creating feedback:', error);
//     res.status(500).json({ error: 'Failed to create feedback', details: error.message });
//   }
// });

// // Health check
// app.get('/api/health', (req, res) => {
//   res.json({ status: 'OK', message: 'Server is running' });
// });

// app.listen(PORT, () => {
//   console.log(`🚀 Server is running on port ${PORT}`);
//   console.log(`📡 API endpoints available at http://localhost:${PORT}/api`);
//   console.log(`💚 Health check: http://localhost:${PORT}/api/health`);
// });


import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// MongoDB Connect
mongoose.connect(process.env.MONGODB_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => console.log("✅ MongoDB Connected"))
.catch(err => console.log("❌ MongoDB Error:", err));

// Schema
const feedbackSchema = new mongoose.Schema({
  name: String,
  email: String,
  message: String,
  rating: Number,
}, { timestamps: true });

const Feedback = mongoose.model("Feedback", feedbackSchema);

// POST feedback
app.post("/api/feedbacks", async (req, res) => {
  try {
    const savedData = new Feedback(req.body);
    await savedData.save();
    res.status(201).json(savedData);
  } catch (error) {
    res.status(500).json({ message: "Error saving feedback" });
  }
});



// GET all feedback
app.get("/api/feedbacks", async (req, res) => {
  try {
    const data = await Feedback.find().sort({ createdAt: -1 });
    res.json(data);
  } catch (error) {
    res.status(500).json({ message: "Error fetching feedback" });
  }
});

app.get("/api/health", (req, res) => {
  res.status(200).json({
    status: "ok",
    message: "Backend is healthy",
    timestamp: new Date().toISOString()
  });
});



console.log("DB URI Loaded:", process.env.MONGODB_URI);


// Server
app.listen(PORT, () => {
  console.log(`🚀 Server running at http://localhost:${PORT}`);
});
