const weatherService = require('../services/weatherService');
const FarmerProfile = require('../models/FarmerProfile');
const responseService = require('../services/responseService');

/**
 * Get weather data for farmer's location
 */
exports.getWeather = async (req, res) => {
  try {
    const { sessionId, city, state } = req.query;
    
    let location = { city, state };
    
    // If sessionId provided, get location from farmer profile
    if (sessionId && (!city || !state)) {
      const profile = await FarmerProfile.findOne({ sessionId });
      if (profile && profile.location) {
        location = {
          city: profile.location.district || profile.location.village,
          state: profile.location.state
        };
      }
    }
    
    if (!location.city) {
      return res.status(400).json({
        success: false,
        message: responseService.getResponse('locationNeeded', 'hindi'),
        messageEn: responseService.getResponse('locationNeeded', 'english')
      });
    }
    
    const weatherData = await weatherService.getWeather(location.city, location.state);
    
    // Get farmer's language preference
    let language = 'hindi';
    if (sessionId) {
      const profile = await FarmerProfile.findOne({ sessionId });
      if (profile) {
        language = profile.language || 'hindi';
      }
    }
    
    const formattedResponse = responseService.formatWeatherResponse(weatherData, language);
    
    res.json({
      success: true,
      data: weatherData,
      message: formattedResponse,
      language
    });
    
  } catch (error) {
    console.error('Weather Controller Error:', error);
    res.status(500).json({
      success: false,
      message: responseService.getResponse('apiError', 'hindi'),
      error: error.message
    });
  }
};

/**
 * Get spray advice based on weather
 */
exports.getSprayAdvice = async (req, res) => {
  try {
    const { sessionId, city, state } = req.query;
    
    let location = { city, state };
    
    if (sessionId && (!city || !state)) {
      const profile = await FarmerProfile.findOne({ sessionId });
      if (profile && profile.location) {
        location = {
          city: profile.location.district || profile.location.village,
          state: profile.location.state
        };
      }
    }
    
    if (!location.city) {
      return res.status(400).json({
        success: false,
        message: responseService.getResponse('locationNeeded', 'hindi')
      });
    }
    
    const weatherData = await weatherService.getWeather(location.city, location.state);
    
    let language = 'hindi';
    if (sessionId) {
      const profile = await FarmerProfile.findOne({ sessionId });
      if (profile) {
        language = profile.language || 'hindi';
      }
    }
    
    const sprayAdvice = weatherData.sprayAdvice;
    
    res.json({
      success: true,
      canSpray: sprayAdvice.canSpray,
      reason: sprayAdvice.reason,
      message: sprayAdvice.message,
      weather: {
        temperature: weatherData.temperature,
        humidity: weatherData.humidity,
        isRainy: weatherData.isRainy
      },
      language
    });
    
  } catch (error) {
    console.error('Spray Advice Error:', error);
    res.status(500).json({
      success: false,
      message: responseService.getResponse('apiError', 'hindi'),
      error: error.message
    });
  }
};
