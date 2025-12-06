const mongoose = require('mongoose');

const GuestbookSchema = new mongoose.Schema({
  name: { type: String, required: true },
  message: { type: String, required: true },
  avatar: { type: String, default: '🦁' },
  // We don't need a manual date field, MongoDB's 'timestamps: true' handles it
}, { timestamps: true });

module.exports = mongoose.model('GuestbookEntry', GuestbookSchema);
