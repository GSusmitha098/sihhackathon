// backend/models/GovtScheme.js
const mongoose = require('mongoose');

const GovtSchemeSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String, required: true },
  eligibility: {
    age: Number,
    gender: String,
    location: String,
  },
});

module.exports = mongoose.model('GovtScheme', GovtSchemeSchema);