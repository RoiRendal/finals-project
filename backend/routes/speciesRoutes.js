const express = require('express');
const router = express.Router();
const { getSpecies, updateSpecies } = require('../controllers/speciesController');

router.get('/', getSpecies);
router.put('/:id', updateSpecies);

module.exports = router;
