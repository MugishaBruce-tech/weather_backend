const { DataTypes } = require('sequelize');

module.exports = (sequelize) => {
  const WeatherObservationMeteo = sequelize.define('WeatherObservationMeteo', {
    id: {
      type: DataTypes.BIGINT,
      primaryKey: true,
      autoIncrement: true,
      allowNull: false,
    },
    obs_time_utc: {
      type: DataTypes.DATE(6),
      allowNull: false,
    },
    obs_time_local: {
      type: DataTypes.DATE(6),
      allowNull: false,
    },
    epoch: {
      type: DataTypes.BIGINT,
      allowNull: false,
    },
    solar_radiation_high: {
      type: DataTypes.INTEGER,
      allowNull: true,
    },
    uv_high: {
      type: DataTypes.INTEGER,
      allowNull: true,
    },
    winddir_avg: {
      type: DataTypes.INTEGER,
      allowNull: true,
    },
    humidity_high: {
      type: DataTypes.INTEGER,
      allowNull: true,
    },
    humidity_low: {
      type: DataTypes.INTEGER,
      allowNull: true,
    },
    humidity_avg: {
      type: DataTypes.INTEGER,
      allowNull: true,
    },
    temp_high: {
      type: DataTypes.DOUBLE,
      allowNull: true,
    },
    temp_low: {
      type: DataTypes.DOUBLE,
      allowNull: true,
    },
    temp_avg: {
      type: DataTypes.DOUBLE,
      allowNull: true,
    },
    windspeed_high: {
      type: DataTypes.DOUBLE,
      allowNull: true,
    },
    windspeed_low: {
      type: DataTypes.DOUBLE,
      allowNull: true,
    },
    windspeed_avg: {
      type: DataTypes.DOUBLE,
      allowNull: true,
    },
    windgust_high: {
      type: DataTypes.DOUBLE,
      allowNull: true,
    },
    windgust_low: {
      type: DataTypes.DOUBLE,
      allowNull: true,
    },
    windgust_avg: {
      type: DataTypes.DOUBLE,
      allowNull: true,
    },
    dewpt_high: {
      type: DataTypes.DOUBLE,
      allowNull: true,
    },
    dewpt_low: {
      type: DataTypes.DOUBLE,
      allowNull: true,
    },
    dewpt_avg: {
      type: DataTypes.DOUBLE,
      allowNull: true,
    },
    windchill_high: {
      type: DataTypes.DOUBLE,
      allowNull: true,
    },
    windchill_low: {
      type: DataTypes.DOUBLE,
      allowNull: true,
    },
    windchill_avg: {
      type: DataTypes.DOUBLE,
      allowNull: true,
    },
    heatindex_high: {
      type: DataTypes.DOUBLE,
      allowNull: true,
    },
    heatindex_low: {
      type: DataTypes.DOUBLE,
      allowNull: true,
    },
    heatindex_avg: {
      type: DataTypes.DOUBLE,
      allowNull: true,
    },
    pressure_max: {
      type: DataTypes.DOUBLE,
      allowNull: true,
    },
    pressure_min: {
      type: DataTypes.DOUBLE,
      allowNull: true,
    },
    pressure_trend: {
      type: DataTypes.DOUBLE,
      allowNull: true,
    },
    precip_rate: {
      type: DataTypes.DOUBLE,
      allowNull: true,
    },
    precip_total: {
      type: DataTypes.DOUBLE,
      allowNull: true,
    },
    qc_status: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    // This will be the foreign key linking to the WeatherStationMeteo model
    station_id: {
      type: DataTypes.BIGINT,
      allowNull: false,
      references: {
        model: 'weather_stationmeteo', // This is the table name of the station model
        key: 'id',
      },
    },
    alert_processed: {
      type: DataTypes.BOOLEAN,
      allowNull: false,
      defaultValue: false,
    },
  }, {
    tableName: 'weather_observationmeteo',
    timestamps: true, // This will manage created_at and updated_at
    createdAt: 'created_at',
    updatedAt: 'updated_at', // Map updatedAt to updated_at column if it exists
  });

  return WeatherObservationMeteo;
};
