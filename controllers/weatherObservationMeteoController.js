const db = require("../models");
const WeatherObservationMeteo = db.WeatherObservationMeteo;
const WeatherStationMeteo = db.WeatherStationMeteo;

/**
 * @desc    Get weather observations, optionally filtered by station_id.
 * @route   GET /api/observations
 */
exports.getObservations = async (req, res) => {
  try {
    // Get station_id from the URL query params (could be 'IBUJUM3' or a number)
    let { station_id } = req.query;

    let options = {
      order: [["obs_time_utc", "DESC"]], // Get the most recent data first
      include: [{ model: WeatherStationMeteo }], // Include the station info
    };

    // This block handles the translation from a string ID to a numeric ID
    if (station_id) {
      let numericStationId = parseInt(station_id, 10);

      // If the station_id is a string like "IBUJUM3", find its numeric primary key.
      if (isNaN(numericStationId)) {
        const station = await WeatherStationMeteo.findOne({
          where: { station_id: station_id },
        });
        // If a station is found, use its numeric 'id'. Otherwise, use -1 to ensure no results.
        numericStationId = station ? station.id : -1;
      }

      // Add the 'where' clause to filter by the correct numeric station ID.
      options.where = { station_id: numericStationId };
    } 

    const observations = await WeatherObservationMeteo.findAll(options);
    res.json(observations);
  } catch (error) {
    console.error("Error fetching weather observations:", error);
    res.status(500).json({ message: "Error fetching weather observations" });
  }
};

/**
 * @desc    Create a new weather observation
 * @route   POST /api/observations
 */
exports.createObservation = async (req, res) => {
  try {
    // Ensure the station_id exists before creating an observation
    const station = await WeatherStationMeteo.findByPk(req.body.station_id);
    if (!station) {
      return res.status(404).json({ message: "Station not found" });
    }
    const newObservation = await WeatherObservationMeteo.create(req.body);
    res.status(201).json(newObservation);
  } catch (error) {
    console.error("Error creating weather observation:", error);
    res.status(400).json({
      message: "Error creating weather observation",
      error: error.message,
    });
  }
};
