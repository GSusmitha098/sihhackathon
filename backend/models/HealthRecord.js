// backend/models/HealthRecord.js
const mongoose = require('mongoose');

const HealthRecordSchema = new mongoose.Schema({
  migrantId: { type: mongoose.Schema.Types.ObjectId, ref: 'Migrant', required: true },
  reportName: { type: String, required: true },
  hospitalName: { type: String, required: true },
  doctorName: { type: String, required: true },
  reportFileUrl: { type: String, required: true },
  uploadedAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model('HealthRecord', HealthRecordSchema);