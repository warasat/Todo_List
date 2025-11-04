const express = require('express');
const { registerUser, loginUser } = require('../services/auth.service');
const router = express.Router();

router.post('/', (req, res) => {
  return res.status(400).json({ error: 'Use /register or /login' });
});

router.post('/register', async (req, res) => {
  try {
    const { email, password, firstname, lastname, DOB, Gender, isAdmin } = req.body;
    const newUser = await registerUser(email, password, firstname, lastname, DOB, Gender, isAdmin);
    res.status(201).json({
      message: 'User registered successfully',
      user: {
        email: newUser.email, password: newUser.password, firstname: newUser.firstname, lastname: newUser.lastname,
        DOB: newUser.DOB, Gender: newUser.Gender, isAdmin: newUser.isAdmin
      }
    });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    const token = await loginUser(email, password);
    res.json({ message: 'Login successful', token });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

module.exports = router;