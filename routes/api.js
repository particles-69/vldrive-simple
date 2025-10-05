const express = require('express');
const router = express.Router();
const FileLink = require('../models/FileLink');
const crypto = require('crypto');

// Create file link
router.post('/files/create', async (req, res) => {
  if (!req.session.isAdmin) {
    return res.status(401).json({ error: 'Unauthorized' });
  }

  const { title, description, links } = req.body;
  const uniqueId = crypto.randomBytes(4).toString('hex');

  const fileLink = await FileLink.create({
    uniqueId,
    title,
    description,
    links: links.map(link => ({
      url: link.url,
      name: link.name,
      type: link.url.includes('drive.google.com') ? 'drive' : 'other'
    })),
    createdBy: 'admin'
  });

  res.json({ success: true, uniqueId, url: `/share/${uniqueId}` });
});

// Delete file link
router.delete('/files/:id', async (req, res) => {
  if (!req.session.isAdmin) {
    return res.status(401).json({ error: 'Unauthorized' });
  }
  await FileLink.deleteOne({ uniqueId: req.params.id });
  res.json({ success: true });
});

// Download redirect
router.get('/download/:fileId', (req, res) => {
  const fileId = req.params.fileId;
  res.redirect(`https://drive.google.com/uc?export=download&id=${fileId}&confirm=t`);
});

module.exports = router;
