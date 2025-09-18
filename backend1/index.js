const express = require('express');
const cors = require('cors');
const swaggerUi = require("swagger-ui-express");
const swaggerSpec = require("./swagger");
const mongoose = require('mongoose');

const app = express();

// Environment
const PORT = process.env.PORT || 10062;
const FRONTEND_ORIGIN = process.env.FRONTEND_ORIGIN || 'http://localhost:10060';
const MONGO_URL = process.env.MONGO_URL || 'mongodb://mongo:27017/fitnessgo';

// MongoDB Connection
mongoose.connect(MONGO_URL, {
  useNewUrlParser: true,
  useUnifiedTopology: true
})
.then(() => console.log("MongoDB connected"))
.catch(err => {
  console.error("MongoDB connection failed:", err.message);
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
app.use("/api/docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));

// Routes
const mealRoutes = require('./routes/meals'); // Corrected missing import

app.use('/api/meals', mealRoutes); //  Register meal routes



// Server Start
app.listen(PORT, '0.0.0.0', () => {
  console.log(`✅ Backend1 listening on port ${PORT}`);
});

