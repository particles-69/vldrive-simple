const mongoose = require('mongoose');

const FileLinkSchema = new mongoose.Schema({
  uniqueId: { type: String, required: true, unique: true },
  title: { type: String, required: true },
  description: String,
  links: [{
    url: String,
    name: String,
    type: { type: String, enum: ['drive', 'other'] }
  }],
  createdBy: String,
  views: { type: Number, default: 0 },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('FileLink', FileLinkSchema);
