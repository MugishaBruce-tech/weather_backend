const express = require('express');
const router = express.Router();

// Import controllers
const stationController = require('../controllers/weatherStationMeteoController');
const observationController = require('../controllers/weatherObservationMeteoController');
const { processStationData } = require('../controllers/weatherController');

// Station routes
router.post('/stations', stationController.createStation);
router.get('/stations', stationController.getAllWeatherStationMeteo);

// New route for processing station data and triggering alerts
router.post('/station-data', processStationData);

// Observation routes
router.get('/observations', observationController.getObservations);
router.post('/observations', observationController.createObservation);
router.get('/stations/:id', stationController.getStationById);



module.exports = router;