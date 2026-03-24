const express = require('express');
const mongoose = require('mongoose');
const bodyParser = require('body-parser');
const cors = require('cors');
const userRoutes = require('./routes/userRoutes');

const app = express();
const PORT = 3000;  // Hardcoded port

// Middleware
app.use(bodyParser.json());
app.use(cors()); // Enable CORS for all routes

// Test route to check server
app.get('/', (req, res) => {
    res.send('👍 Server is up and running!');
});

// MongoDB Connection (Direct URI)
mongoose.connect('mongodb://127.0.0.1:27017/userdb')
  .then(() => console.log('✅ MongoDB connected'))
  .catch(err => console.error(err));



// Routes
app.use('/api/users', userRoutes);

// Centralized Error Handling Middleware
app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ error: 'Something went wrong! Please try again later.' });
});

// Start Server
app.listen(PORT, () => {
    console.log(`🚀 Server running on http://localhost:${PORT}`);
});
