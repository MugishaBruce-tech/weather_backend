const cron = require('node-cron');
const db = require('./models');
const { sendHighTemperatureAlert } = require('./emailService');
const WeatherObservationMeteo = db.WeatherObservationMeteo;
const WeatherStationMeteo = db.WeatherStationMeteo;
const { Op } = require('sequelize');

// Schedule a job to run every minute to check for high temperatures
cron.schedule('* * * * *', async () => {
  console.log('Running a job every minute to check for high temperatures');
  try {
    const highTempObservations = await WeatherObservationMeteo.findAll({
      where: {
        temp_high: {
          [Op.gt]: 40,
        },
        alert_processed: false,
      },
      include: [{ model: WeatherStationMeteo, required: true }],
    });

    if (highTempObservations.length > 0) {
      console.log(`Found ${highTempObservations.length} new high temperature observations.`);
    }

    for (const observation of highTempObservations) {
      try {
        await sendHighTemperatureAlert(
          observation.WeatherStationMeteo.station_id,
          observation.temp_high
        );
        
        // Mark the observation as processed
        observation.alert_processed = true;
        await observation.save();
        
        console.log(`Alert sent and observation ${observation.id} marked as processed.`);
      } catch (emailError) {
        console.error(`Failed to process observation ${observation.id}:`, emailError);
      }
    }
  } catch (error) {
    console.error('Error checking for high temperatures:', error);
  }
});

console.log('Background job for temperature alerts has been scheduled.');
