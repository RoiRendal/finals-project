const express = require('express');
const router = express.Router();
const { getEntries, addEntry, deleteEntry } = require('../controllers/guestbookController');

router.route('/')
  .get(getEntries)
  .post(addEntry);

router.delete('/:id', deleteEntry);

module.exports = router;
