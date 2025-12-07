const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors');
const connectDB = require('./config/db');

// Route files
const speciesRoutes = require('./routes/speciesRoutes');
const guestbookRoutes = require('./routes/guestbookRoutes');

// 1. Load config
dotenv.config();

// 2. Connect to Database
connectDB();

// 3. Initialize App
const app = express();

// 4. Middleware (Allows JSON data and Frontend communication)
app.use(cors());
app.use(express.json()); // Allows us to parse JSON bodies

// Mount Routers
app.use('/api/species', speciesRoutes);
app.use('/api/guestbook', guestbookRoutes);

// 5. Basic Route (Test if it works)
app.get('/', (req, res) => {
  res.send('API is running... WELCOME TO THE CAT SERVER');
});

// 6. Start Server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`[SERVER] Running on port ${PORT}`);
});
