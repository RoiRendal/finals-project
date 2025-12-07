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

// @desc    Update an entry
// @route   PUT /api/guestbook/:id
const updateEntry = async (req, res) => {
  try {
    const { message } = req.body; // We only allow editing the message, not the name
    
    if (!message) {
      return res.status(400).json({ message: 'Message cannot be empty' });
    }

    // findByIdAndUpdate(id, data, options)
    const updatedEntry = await GuestbookEntry.findByIdAndUpdate(
      req.params.id,
      { message },
      { new: true } // Return the updated version, not the old one
    );

    if (!updatedEntry) {
      return res.status(404).json({ message: 'Entry not found' });
    }

    res.json(updatedEntry);
  } catch (error) {
    res.status(500).json({ message: 'Update failed' });
  }
};

module.exports = { getEntries, addEntry, deleteEntry, updateEntry };
