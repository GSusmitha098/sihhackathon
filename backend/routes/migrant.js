// backend/routes/migrant.js
const express = require('express');
const router = express.Router();
const Migrant = require('../models/Migrant');
const HealthRecord = require('../models/HealthRecord');
const GovtScheme = require('../models/GovtScheme');
const authMiddleware = require('../middleware/authMiddleware'); // We'll create this

// Get migrant details
router.get('/details', authMiddleware('migrant'), async (req, res) => {
  try {
    const migrant = await Migrant.findById(req.user.id).select('-password');
    res.json(migrant);
  } catch (err) {
    res.status(500).send('Server error');
  }
});

// Update migrant details
router.put('/details', authMiddleware('migrant'), async (req, res) => {
  try {
    const updateData = req.body;
    await Migrant.findByIdAndUpdate(req.user.id, updateData);
    res.json({ msg: 'Details updated' });
  } catch (err) {
    res.status(500).send('Server error');
  }
});

// Add health record
router.post('/health-record', authMiddleware('migrant'), async (req, res) => {
  try {
    const { reportName, hospitalName, doctorName, reportFileUrl } = req.body;
    const record = new HealthRecord({
      migrantId: req.user.id,
      reportName,
      hospitalName,
      doctorName,
      reportFileUrl,
    });
    await record.save();
    res.json({ msg: 'Health record added' });
  } catch (err) {
    res.status(500).send('Server error');
  }
});

// Get all health records of migrant
router.get('/health-records', authMiddleware('migrant'), async (req, res) => {
  try {
    const records = await HealthRecord.find({ migrantId: req.user.id });
    res.json(records);
  } catch (err) {
    res.status(500).send('Server error');
  }
});

// Get govt schemes (optionally filter by eligibility)
router.get('/govt-schemes', authMiddleware('migrant'), async (req, res) => {
  try {
    // For simplicity, return all schemes
    const schemes = await GovtScheme.find();
    res.json(schemes);
  } catch (err) {
    res.status(500).send('Server error');
  }
});

module.exports = router;