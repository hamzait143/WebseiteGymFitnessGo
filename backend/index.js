require('dotenv').config();
const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
const app = express();

// CORS middleware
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

// --------- TEST ROUTE ---------
app.get('/ping', (req, res) => {
  res.json({ msg: "pong" });
});

// --------- CORRECT API ROUTES (from controllers folder) ---------
const bookingRoutes = require('./controllers/bookings');
const trainerRoutes = require('./controllers/trainers');
const contactRoutes = require('./controllers/contactMessages');
const progressRoutes = require('./controllers/progress');
const coursesRoutes = require('./controllers/courses');
const dietRoutes = require('./controllers/diet');

// Connect routes with prefixes    
app.use('/api/bookings', bookingRoutes);
app.use('/api/trainers', trainerRoutes);
app.use('/api/messages', contactRoutes);
app.use('/api/progress', progressRoutes);
app.use('/api/courses', coursesRoutes);
app.use('/api/diet', dietRoutes);

// --------- MongoDB Connection ---------
mongoose.connect(
  process.env.MONGO_URL || 'mongodb://mongo:27017/fitnessgo',

  {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  }
)
.then(() => console.log('MongoDB connected'))
.catch((err) => console.error(' MongoDB connection error:', err));

// --------- Start Server ---------
const PORT = process.env.PORT;
app.listen(PORT, '0.0.0.0', () => {
  console.log(`Server running on port ${PORT}`);
});
