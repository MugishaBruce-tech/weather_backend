const db = require('../models');
const WeatherStationMeteo = db.WeatherStationMeteo;

/**
 * @desc    Create a new weather station
 * @route   POST /api/stations
 */
exports.createStation = async (req, res) => {
  try {
    const newStation = await WeatherStationMeteo.create(req.body);
    res.status(201).json(newStation);
  } catch (error) {
    console.error('Error creating weather station:', error);
    res.status(400).json({ message: 'Error creating weather station', error: error.message });
  }
};

exports.getAllWeatherStationMeteo = async (req, res) => {
  try {
    const data = await WeatherStationMeteo.findAll();
    res.status(200).json(data);
  } catch (error) {
    res.status(500).json({
      message: error.message || 'Some error occurred while retrieving weather station meteo data.',
    });
  }
};

/**
 * @desc    Get a single weather station by its ID
 * @route   GET /api/stations/:id
 */
exports.getStationById = async (req, res) => {
  try {
    const id = parseInt(req.params.id, 10);

    if (isNaN(id)) {
      return res.status(400).json({ message: 'Invalid station ID provided.' });
    }

    const station = await WeatherStationMeteo.findByPk(id);

    if (station) {
      res.status(200).json(station);
    } else {
      res.status(404).json({ message: `Cannot find station with id=${id}` });
    }
  } catch (error) {
    res.status(500).json({ message: 'Error retrieving station with id=' + req.params.id });
  }
};
