const mongoose = require('mongoose');

const SpeciesSchema = new mongoose.Schema({
  id: { type: String, required: true, unique: true }, // e.g., 'lion'
  name: { type: String, required: true },             // e.g., 'The Lion'
  scientificName: { type: String },
  navLabel: { type: String, required: true },         // e.g., '🦁 The Lion'
  emoji: { type: String },
  imageName: { type: String },  // e.g., 'lion' (to map to the frontend import)
  imageCredit: { type: String }, // e.g., 'Photo by National Geographic'
  
  // The 'content' field is an array of flexible objects
  // This matches your 'moreCats.js' structure exactly.
  content: [
    {
      type: { type: String, required: true }, // 'header', 'paragraph', 'stats', etc.
      text: { type: String },
      title: { type: String },                // For lists
      source: { type: String },               // For quotes
      data: { type: Object },                 // For the stats table
      items: [{ type: String }]               // For lists
    }
  ]
}, { timestamps: true });

module.exports = mongoose.model('Species', SpeciesSchema);
