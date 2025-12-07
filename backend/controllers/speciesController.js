const Species = require('../models/Species');

// @desc    Get all species
// @route   GET /api/species
const getSpecies = async (req, res) => {
  try {
    const species = await Species.find({});
    res.json(species);
  } catch (error) {
    res.status(500).json({ message: 'Server Error' });
  }
};

// @desc    Update a species (e.g. edit the intro)
// @route   PUT /api/species/:id
const updateSpecies = async (req, res) => {
  try {
    const { id } = req.params;
    // We update the specific document based on the custom 'id' field (like 'lion')
    const updatedSpecies = await Species.findOneAndUpdate(
      { id: id }, 
      req.body, 
      { new: true } // Return the updated document
    );

    if (!updatedSpecies) {
      return res.status(404).json({ message: 'Species not found' });
    }

    res.json(updatedSpecies);
  } catch (error) {
    res.status(500).json({ message: 'Update failed' });
  }
};

module.exports = { getSpecies, updateSpecies };
