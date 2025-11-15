const nodemailer = require('nodemailer');

// Load environment variables from .env file.
// It's best practice to call this once at the start of your main app file (e.g., app.js or index.js)
require('dotenv').config();

// 1. Create a reusable transporter object using the same configuration
const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: process.env.SMTP_PORT,
    secure: false, // false for port 587, which uses STARTTLS
    auth: {
        user: process.env.SMTP_USER, // Get user from .env
        pass: process.env.SMTP_PASS, // Get password from .env
    },
});

/**
 * Sends a high temperature alert email.
 * @param {string} stationId - The ID of the weather station.
 * @param {number} temperature - The reported temperature.
 */
const sendHighTemperatureAlert = async (stationId, temperature) => {
    try {
        const mailOptions = {
            from: `"Système d'Alerte Météo" <${process.env.SMTP_USER}>`,
            to: process.env.ALERT_RECIPIENTS, // Get recipients from .env
            subject: `Alerte de Température Élevée pour la Station ${stationId}`,
            html: `
                <!DOCTYPE html>
                <html lang="fr">
                <head>
                    <meta charset="UTF-8">
                    <meta name="viewport" content="width=device-width, initial-scale=1.0">
                    <style>
                        body {
                            font-family: Arial, sans-serif;
                            background-color: #f4f4f4;
                            margin: 0;
                            padding: 0;
                        }
                        .container {
                            width: 100%;
                            max-width: 600px;
                            margin: 20px auto;
                            background-color: #ffffff;
                            border-radius: 8px;
                            overflow: hidden;
                            box-shadow: 0 4px 8px rgba(0,0,0,0.1);
                        }
                        .header {
                            background-color: #d9534f;
                            color: #ffffff;
                            padding: 20px;
                            text-align: center;
                        }
                        .header h1 {
                            margin: 0;
                            font-size: 24px;
                        }
                        .content {
                            padding: 30px;
                            line-height: 1.6;
                            color: #333333;
                        }
                        .footer {
                            text-align: center;
                            padding: 20px;
                            font-size: 12px;
                            color: #777777;
                        }
                    </style>
                </head>
                <body>
                    <div class="container">
                        <div class="header">
                            <h1>Alerte de Température Élevée</h1>
                        </div>
                        <div class="content">
                            <p>Bonjour,</p>
                            <p>La température à la station <strong>${stationId}</strong> a dépassé le seuil de 40°C.</p>
                            <p>Température actuelle signalée : <strong>${temperature}°C</strong></p>
                            <p>Heure de l'alerte : ${new Date().toLocaleString('fr-FR')}</p>
                        </div>
                        <div class="footer">
                            <p>Ceci est un message automatisé. Veuillez ne pas répondre.</p>
                        </div>
                    </div>
                </body>
                </html>
            `,
        };
        const info = await transporter.sendMail(mailOptions);
        console.log('Alert email sent successfully: ' + info.response);
    } catch (error) {
        console.error('Error sending temperature alert email:', error);
    }
};

module.exports = { sendHighTemperatureAlert };