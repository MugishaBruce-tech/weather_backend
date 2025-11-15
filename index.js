require('dotenv').config();
const express = require('express');
const cors = require('cors'); // Import cors
const app = express();
const port = process.env.PORT || 3000;

const db = require('./models'); // Import the models

app.use(express.json()); // For parsing application/json
app.use(cors()); // Use cors middleware

const weatherRoutes = require('./routes/weatherRoutes'); // Import weather routes
require('./backgroundJobs'); // Import and start background jobs


app.get('/', (req, res) => {
  res.send('Weather station backend is running!');
});

app.use('/api', weatherRoutes); // Use weather routes

// Sync database and start server
db.sequelize.sync()
  .then(() => {
    app.listen(port, () => {
      console.log(`Server is listening on port ${port}`);
    });
  })
  .catch(err => {
    console.error('Unable to connect to the database:', err);
  });
