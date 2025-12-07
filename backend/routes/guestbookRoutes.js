const express = require('express');
const router = express.Router();
const { getEntries, addEntry, deleteEntry, updateEntry } = require('../controllers/guestbookController');

router.route('/')
  .get(getEntries)
  .post(addEntry);

router.route('/:id')
  .delete(deleteEntry)
  .put(updateEntry);

module.exports = router;
