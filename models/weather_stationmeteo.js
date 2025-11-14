const { Sequelize, DataTypes } = require('sequelize');

module.exports = (sequelize) => {
  const WeatherStationMeteo = sequelize.define('WeatherStationMeteo', {
    id: {
      type: DataTypes.BIGINT,
      primaryKey: true,
      autoIncrement: true,
      allowNull: false,
    },
    station_id: {
      type: DataTypes.STRING(50),
      allowNull: false,
    },
    DESCRIPTION: {
      type: DataTypes.STRING(20),
      allowNull: true,
    },
    PERSONE_NOM: {
      type: DataTypes.STRING(20),
      allowNull: true,
    },
    PERSONNE_PRENOM: {
      type: DataTypes.STRING(20),
      allowNull: true,
    },
    PERSONNE_EMAIL: {
      type: DataTypes.STRING(20),
      allowNull: true,
    },
    PERSONNE_TEL: {
      type: DataTypes.STRING(20),
      allowNull: true,
    },
    latitude: {
      type: DataTypes.DOUBLE,
      allowNull: false,
    },
    longitude: {
      type: DataTypes.DOUBLE,
      allowNull: false,
    },
    timezone: {
      type: DataTypes.STRING(50),
      allowNull: false,
    },
  }, {
    tableName: 'weather_stationmeteo',
    timestamps: false, // Timestamps are not in the table
  });

  return WeatherStationMeteo;
};
