const Sequelize = require('sequelize');
const sequelize = require('../config/database');

const WeatherStationMeteo = require('./weather_stationmeteo')(sequelize);
const WeatherObservationMeteo = require('./weather_observationmeteo')(sequelize);

// Define associations
// A WeatherStationMeteo has many WeatherObservationMeteo records
WeatherStationMeteo.hasMany(WeatherObservationMeteo, {
  foreignKey: 'station_id',
  as: 'observations',
});
// A WeatherObservationMeteo belongs to one WeatherStationMeteo
WeatherObservationMeteo.belongsTo(WeatherStationMeteo, { foreignKey: 'station_id' });

const db = {};
db.Sequelize = Sequelize;
db.sequelize = sequelize;
db.WeatherStationMeteo = WeatherStationMeteo;
db.WeatherObservationMeteo = WeatherObservationMeteo;

module.exports = db;
