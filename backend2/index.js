const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
const swaggerUi = require("swagger-ui-express");
const swaggerSpec = require("./swagger");

const app = express();

// Environment Variables
const PORT = process.env.PORT || 10063;
const FRONTEND_ORIGIN = process.env.FRONTEND_ORIGIN || 'http://localhost:10060';
const MONGO_URL = process.env.MONGO_URL || 'mongodb://mongo:27017/fitnessgo';

// MongoDB Connection
mongoose.connect(MONGO_URL, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => console.log("✅ MongoDB connected (User Service)"))
.catch(err => {
  console.error("❌ MongoDB connection failed:", err.message);
  process.exit(1);
});

// Middleware
app.use(cors({
  origin: (origin, callback) => {
    const allowedOrigins = ['http://localhost:10060', 'http://194.94.204.12:10060'];
    if (!origin || allowedOrigins.includes(origin)) {
      callback(null, true);
    } else {
      callback(new Error('CORS not allowed for this origin'));
    }
  },
  credentials: true
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes
const authRoutes = require('./controllers/auth');
const userRoutes = require('./controllers/UserController');

app.use('/api/auth', authRoutes);        // Login/Register
app.use('/api/users', userRoutes);       // User profile, stats, etc.
app.use("/api/docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));


// Server Start
app.listen(PORT, '0.0.0.0', () => {
  console.log(`✅ Backend listening on port ${PORT}`);
});

