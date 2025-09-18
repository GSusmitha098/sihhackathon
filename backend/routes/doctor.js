// backend/routes/doctor.js
const express = require('express');
const router = express.Router();
const Doctor = require('../models/Doctor');
const HealthRecord = require('../models/HealthRecord');
const Migrant = require('../models/Migrant');
const authMiddleware = require('../middleware/authMiddleware');

// Get doctor details
router.get('/details', authMiddleware('doctor'), async (req, res) => {
  try {
    const doctor = await Doctor.findById(req.user.id).select('-password');
    res.json(doctor);
  } catch (err) {
    res.status(500).send('Server error');
  }
});

// Update doctor details
router.put('/details', authMiddleware('doctor'), async (req, res) => {
  try {
    const updateData = req.body;
    await Doctor.findByIdAndUpdate(req.user.id, updateData);
    res.json({ msg: 'Details updated' });
  } catch (err) {
    res.status(500).send('Server error');
  }
});

// Search migrant health records by Aadhar number
router.get('/health-records', authMiddleware('doctor'), async (req, res) => {
  try {
    const { aadharNumber } = req.query;
    if (!aadharNumber) return res.status(400).json({ msg: 'Aadhar number required' });

    const migrant = await Migrant.findOne({ aadharNumber });
    if (!migrant) return res.status(404).json({ msg: 'Migrant not found' });

    const records = await HealthRecord.find({ migrantId: migrant._id });
    res.json(records);
  } catch (err) {
    res.status(500).send('Server error');
  }
});

module.exports = router;