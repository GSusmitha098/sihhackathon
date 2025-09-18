// backend/routes/auth.js
const express = require('express');
const router = express.Router();
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const Migrant = require('../models/Migrant');
const Doctor = require('../models/Doctor');

const JWT_SECRET = process.env.JWT_SECRET || 'secretkey';

// Register route
router.post('/register', async (req, res) => {
  const { actor, data } = req.body; // actor: 'migrant' or 'doctor', data: form data

  try {
    let user;
    if (actor === 'migrant') {
      const exists = await Migrant.findOne({ email: data.email });
      if (exists) return res.status(400).json({ msg: 'Email already registered' });

      const hashedPassword = await bcrypt.hash(data.password, 10);
      user = new Migrant({ ...data, password: hashedPassword });
      await user.save();
    } else if (actor === 'doctor') {
      const exists = await Doctor.findOne({ email: data.email });
      if (exists) return res.status(400).json({ msg: 'Email already registered' });

      const hashedPassword = await bcrypt.hash(data.password, 10);
      user = new Doctor({ ...data, password: hashedPassword });
      await user.save();
    } else {
      return res.status(400).json({ msg: 'Invalid actor type' });
    }
    res.json({ msg: 'Registration successful' });
  } catch (err) {
    console.error(err);
    res.status(500).send('Server error');
  }
});

// Login route
router.post('/login', async (req, res) => {
  const { actor, email, password } = req.body;

  try {
    let user;
    if (actor === 'migrant') {
      user = await Migrant.findOne({ email });
    } else if (actor === 'doctor') {
      user = await Doctor.findOne({ email });
    } else {
      return res.status(400).json({ msg: 'Invalid actor type' });
    }

    if (!user) return res.status(400).json({ msg: 'Login failed: User not found' });

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(400).json({ msg: 'Login failed: Incorrect password' });

    const payload = { id: user._id, actor, email: user.email };
    const token = jwt.sign(payload, JWT_SECRET, { expiresIn: '1d' });

    res.json({ token, actor, firstName: user.firstName });
  } catch (err) {
    console.error(err);
    res.status(500).send('Server error');
  }
});

module.exports = router;