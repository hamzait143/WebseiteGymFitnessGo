// backend3/index.js
const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
const swaggerUi = require("swagger-ui-express");
const swaggerSpec = require("./swagger");


const app = express();

// == Middleware ==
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

// == MongoDB Connection ==
mongoose.connect('mongodb://mongo:27017/fitnessgo', {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => console.log('✅ MongoDB connected'))
.catch(err => {
  console.error('❌ MongoDB connection failed:', err.message);
  process.exit(1);
});

// == Routes ==
const challengeRoutes = require('./routes/challenge.routes');
const quotesRoutes = require('./routes/quotes'); 

app.use('/api/quotes', quotesRoutes); 
app.use('/api/challenges', challengeRoutes);
app.use("/api/docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));




// == Server Start ==
const PORT = 10064;
app.listen(PORT, '0.0.0.0', () => {
  console.log(`✅ Backend3 (/indiv) listening on port ${PORT}`);
});

