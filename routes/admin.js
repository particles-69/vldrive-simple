const express = require('express');
const router = express.Router();
const FileLink = require('../models/FileLink');

// Check auth middleware
function requireAuth(req, res, next) {
  if (!req.session.isAdmin) {
    return res.redirect('/admin/login');
  }
  next();
}

// Login page
router.get('/login', (req, res) => {
  res.render('admin-login');
});

// Login POST
router.post('/login', (req, res) => {
  const { username, password } = req.body;
  if (username === process.env.ADMIN_ID && password === process.env.ADMIN_PW) {
    req.session.isAdmin = true;
    res.redirect('/admin');
  } else {
    res.render('admin-login', { error: 'Invalid credentials' });
  }
});

// Dashboard
router.get('/', requireAuth, async (req, res) => {
  const fileLinks = await FileLink.find().sort({ createdAt: -1 });
  res.render('admin-dashboard', { fileLinks });
});

// Logout
router.get('/logout', (req, res) => {
  req.session.destroy();
  res.redirect('/admin/login');
});

module.exports = router;
