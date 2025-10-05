const express = require('express');
const router = express.Router();
const FileLink = require('../models/FileLink');

// Home page
router.get('/', (req, res) => {
  res.render('index');
});

// Share page
router.get('/share/:id', async (req, res) => {
  try {
    const fileLink = await FileLink.findOne({ uniqueId: req.params.id });
    if (!fileLink) {
      return res.status(404).render('404');
    }
    fileLink.views += 1;
    await fileLink.save();
    res.render('share', { data: fileLink });
  } catch (error) {
    res.status(500).send('Error loading file');
  }
});

module.exports = router;
