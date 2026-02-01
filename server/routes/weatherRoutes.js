const express = require('express');
const router = express.Router();
const weatherController = require('../controllers/weatherController');

/**
 * @route   GET /api/weather
 * @desc    Get weather data for a location
 * @access  Public
 */
router.get('/', weatherController.getWeather);

/**
 * @route   GET /api/weather/spray-advice
 * @desc    Get spray advice based on weather conditions
 * @access  Public
 */
router.get('/spray-advice', weatherController.getSprayAdvice);

module.exports = router;
