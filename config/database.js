var mongoose = require('mongoose');
require('dotenv').config();

// Connect to MongoDB Atlas
mongoose.connect(process.env.MONGODB_URI)
  .then(function() {
    console.log('Connected to MongoDB Atlas');
  })
  .catch(function(err) {
    console.log('MongoDB connection error:', err);
    process.exit(1);
  });