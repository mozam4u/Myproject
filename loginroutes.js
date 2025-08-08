const express = require('express');
const router = express.Router();
const User = require('../models/User');
const bcrypt = require('bcrypt');

const saltRounds = 10;

// Registration
router.post('/register', async (req, res) => {
  const { firstname, lastname, email, password, role } = req.body;

  const hashedPass = await bcrypt.hash(password, saltRounds);
  const user = new User({ firstname, lastname, email, password: hashedPass, role });

  await user.save();
  res.json({ message: 'Registered successfully' });
});

// Login
router.post('/login', async (req, res) => {
  const { email, password, role } = req.body;
  const user = await User.findOne({ email, role });

  if (!user) return res.status(404).json({ message: 'User not found' });

  const valid = await bcrypt.compare(password, user.password);
  if (!valid) return res.status(401).json({ message: 'Invalid password' });

  // Save user session
  req.session.user = user;
  res.json({ message: 'Login successful', user });
});

module.exports = router;
