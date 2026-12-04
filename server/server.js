const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const dotenv = require('dotenv');
const path = require('path');

dotenv.config();

const rateLimit = require('express-rate-limit');

// Contact form rate limiter — 5 submissions per 15 minutes per IP
const contactLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 5,
  message: { message: 'Too many contact requests. Please try again later.' },
  standardHeaders: true,
  legacyHeaders: false
});

const app = express();
app.set('trust proxy', 1);

const allowedOrigins = process.env.CLIENT_URLS
  ? process.env.CLIENT_URLS.split(',').map((s) => s.trim().replace(/\/+$/, ''))
  : ['http://localhost:5173', 'http://localhost:3000'];

// Middleware
app.use(cors({
  origin: (origin, callback) => {
    if (!origin) return callback(null, true);
    const clean = origin.replace(/\/+$/, '');
    if (allowedOrigins.includes(clean) || /^https:\/\/[a-z0-9-]+\.onrender\.com$/i.test(clean)) {
      return callback(null, true);
    }
    return callback(new Error('Not allowed by CORS'));
  },
  credentials: true
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Static folder for local uploads
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// Database Connection
const PORT = process.env.PORT || 5000;
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/portfolio';

mongoose.connect(MONGODB_URI)
  .then(() => {
    console.log('Connected to MongoDB');
    app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
  })
  .catch((err) => {
    console.error('Failed to connect to MongoDB', err);
  });

// Atlas connection logging
mongoose.connection.on('connected', () => {
  console.log('Host:', mongoose.connection.host);
  console.log('Database:', mongoose.connection.name);
});

// Basic Route & Load-Balancer Health Check
app.get('/', (req, res) => {
  res.send('Portfolio API is running...');
});

app.get('/api/health', (req, res) => {
  res.json({
    status: 'ok',
    instance: process.env.INSTANCE_ID || 'server-1',
    uptime: Math.round(process.uptime()),
  });
});

// API Routes
app.use('/api/projects', require('./routes/projectRoutes'));
app.use('/api/skills', require('./routes/skillRoutes'));
app.use('/api/internships', require('./routes/internshipRoutes'));
app.use('/api/achievements', require('./routes/achievementRoutes'));
app.use('/api/education', require('./routes/educationRoutes'));
app.use('/api/messages', contactLimiter, require('./routes/messageRoutes'));

const { errorHandler } = require('./middleware/errorMiddleware');
app.use(errorHandler);
