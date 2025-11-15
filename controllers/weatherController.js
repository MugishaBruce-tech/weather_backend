const { sendHighTemperatureAlert } = require('../emailService'); // Adjust path if needed

const TEMPERATURE_THRESHOLD = 40;

// This map tracks the last alert time to prevent spamming.
// For production, consider using a database or a cache like Redis instead of an in-memory map.
const lastAlertSent = new Map();
const ALERT_COOLDOWN_MS = 60 * 60 * 1000; // 1 hour in milliseconds

/**
 * Processes incoming data from a weather station and sends alerts if needed.
 * @param {import('express').Request} req
 * @param {import('express').Response} res
 */
const processStationData = async (req, res) => {
    const { stationId, temperature } = req.body;

    // --- Your existing logic to save data to the database would go here ---
    console.log(`Received data from ${stationId}: Temperature = ${temperature}°C`);

    // --- New Alerting Logic ---
    if (temperature > TEMPERATURE_THRESHOLD) {
        const now = Date.now();
        const lastAlertTime = lastAlertSent.get(stationId);

        if (!lastAlertTime || (now - lastAlertTime) > ALERT_COOLDOWN_MS) {
            console.log(`Threshold exceeded for station ${stationId}. Triggering email alert.`);
            sendHighTemperatureAlert(stationId, temperature); // Send email asynchronously
            lastAlertSent.set(stationId, now); // Update the last alert timestamp
        }
    }

    res.status(200).json({ message: 'Data received successfully' });
};

module.exports = { processStationData };