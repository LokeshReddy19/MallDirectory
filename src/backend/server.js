// backend/server.js
const express = require('express');
const mongoose = require('mongoose');
const bodyParser = require('body-parser');
const ABC = require('./models/abc');
const  Auth = require('./models/auth.js')
const cors = require('cors')
 // Updated import statement

const app = express();
const PORT = process.env.PORT || 3000;
app.use(cors())
// Middleware
app.use(bodyParser.json());

// MongoDB connection
mongoose.connect('mongodb://localhost:27017/data');

// Routes
// Login route (not implemented in this example)
app.post('/auth', async(req, res) => {
  // Implement authentication logic here
  const data = await Auth.create(req.body)
  res.send(data)
});



// Get all malls route
app.get('/api/malls', async (req, res) => {
  try {
    const malls = await ABC.find(); // Updated model usage
    console.log(malls)
    res.json(malls);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server Error' });
  }
});

// Start server
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
