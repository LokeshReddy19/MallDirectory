// backend/models/abc.js
const mongoose = require('mongoose');

const abcSchema = new mongoose.Schema({
  name: String,
  stalls: [{
    name: String,
    directions: String,
  }],
});

const ABC = mongoose.model('ABC', abcSchema);

module.exports = ABC;
