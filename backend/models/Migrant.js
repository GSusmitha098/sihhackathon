// backend/models/Migrant.js
const mongoose = require('mongoose');

const MigrantSchema = new mongoose.Schema({
  firstName: { type: String, required: true },
  lastName: { type: String, required: true },
  aadharNumber: { type: String, required: true, unique: true },
  phoneNumber: { type: String, required: true },
  fromAddress: { type: String, required: true },
  stay: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  dob: { type: Date, required: true },
  password: { type: String, required: true },
});

module.exports = mongoose.model('Migrant', MigrantSchema);