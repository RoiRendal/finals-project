const GuestbookEntry = require('../models/GuestbookEntry');

// @desc    Get all entries
// @route   GET /api/guestbook
const getEntries = async (req, res) => {
  try {
    // Sort by newest first (-1)
    const entries = await GuestbookEntry.find({}).sort({ createdAt: -1 });
    res.json(entries);
  } catch (error) {
    res.status(500).json({ message: 'Server Error' });
  }
};

// @desc    Add a new entry
// @route   POST /api/guestbook
const addEntry = async (req, res) => {
  try {
    const { name, message, avatar } = req.body;

    if (!name || !message) {
      return res.status(400).json({ message: 'Please provide name and message' });
    }

    const entry = await GuestbookEntry.create({
      name,
      message,
      avatar
    });

    res.status(201).json(entry);
  } catch (error) {
    res.status(500).json({ message: 'Failed to post entry' });
  }
};

// @desc    Delete an entry
// @route   DELETE /api/guestbook/:id
const deleteEntry = async (req, res) => {
  try {
    await GuestbookEntry.findByIdAndDelete(req.params.id);
    res.json({ message: 'Entry removed' });
  } catch (error) {
    res.status(500).json({ message: 'Delete failed' });
  }
};

module.exports = { getEntries, addEntry, deleteEntry };
