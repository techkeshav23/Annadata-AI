const axios = require('axios');

class WeatherService {
  constructor() {
    this.indianApiUrl = process.env.INDIAN_WEATHER_API_URL;
    this.indianApiKey = process.env.INDIAN_WEATHER_API_KEY;
    this.openWeatherUrl = process.env.OPENWEATHER_API_URL;
    this.openWeatherKey = process.env.OPENWEATHER_API_KEY;
  }

  /**
   * Get weather data - tries Indian API first, falls back to OpenWeatherMap
   * @param {string} city - City/District name
   * @param {string} state - State name
   * @returns {object} Weather data
   */
  async getWeather(city, state = '') {
    try {
      // Try Indian Weather API first
      const weatherData = await this.getIndianWeather(city, state);
      return weatherData;
    } catch (error) {
      console.log('Indian Weather API failed, trying OpenWeatherMap...', error.message);
      // Fallback to OpenWeatherMap
      return await this.getOpenWeather(city);
    }
  }

  /**
   * Get weather from Indian Weather API
   */
  async getIndianWeather(city, state) {
    try {
      const response = await axios.get(this.indianApiUrl, {
        headers: {
          'x-api-key': this.indianApiKey
        },
        params: {
          city: city,
          state: state
        },
        timeout: 10000
      });

      if (response.data) {
        return this.formatIndianWeatherResponse(response.data, city);
      }
      throw new Error('No data from Indian Weather API');
    } catch (error) {
      throw error;
    }
  }

  /**
   * Get weather from OpenWeatherMap (Backup)
   */
  async getOpenWeather(city) {
    try {
      const response = await axios.get(this.openWeatherUrl, {
        params: {
          q: `${city},IN`,
          appid: this.openWeatherKey,
          units: 'metric',
          lang: 'hi'
        },
        timeout: 10000
      });

      return this.formatOpenWeatherResponse(response.data);
    } catch (error) {
      throw new Error('Weather service unavailable');
    }
  }

  /**
   * Format Indian Weather API response
   */
  formatIndianWeatherResponse(data, city) {
    return {
      source: 'indianapi',
      city: city,
      temperature: data.temperature || data.temp || 'N/A',
      humidity: data.humidity || 'N/A',
      description: data.weather || data.description || 'N/A',
      rainChance: data.rain_probability || data.rainChance || 0,
      windSpeed: data.wind_speed || data.windSpeed || 'N/A',
      feelsLike: data.feels_like || data.feelsLike || 'N/A',
      isRainy: this.checkRainCondition(data),
      sprayAdvice: this.getSprayAdvice(data)
    };
  }

  /**
   * Format OpenWeatherMap response
   */
  formatOpenWeatherResponse(data) {
    const isRainy = data.weather && data.weather[0] && 
      ['Rain', 'Drizzle', 'Thunderstorm'].includes(data.weather[0].main);
    
    return {
      source: 'openweathermap',
      city: data.name,
      temperature: Math.round(data.main.temp),
      humidity: data.main.humidity,
      description: data.weather[0].description,
      rainChance: data.rain ? data.rain['1h'] || 0 : 0,
      windSpeed: data.wind.speed,
      feelsLike: Math.round(data.main.feels_like),
      isRainy: isRainy,
      sprayAdvice: this.getSprayAdviceFromCondition(isRainy, data.wind.speed)
    };
  }

  /**
   * Check if rain is expected
   */
  checkRainCondition(data) {
    const rainIndicators = ['rain', 'barish', 'shower', 'drizzle', 'thunderstorm'];
    const weatherDesc = (data.weather || data.description || '').toLowerCase();
    const rainProb = data.rain_probability || data.rainChance || 0;
    
    return rainIndicators.some(indicator => weatherDesc.includes(indicator)) || rainProb > 50;
  }

  /**
   * Get spray advice based on weather conditions
   */
  getSprayAdvice(data) {
    const isRainy = this.checkRainCondition(data);
    const windSpeed = parseFloat(data.wind_speed || data.windSpeed || 0);
    
    if (isRainy) {
      return {
        canSpray: false,
        reason: 'rain_expected',
        message: 'बारिश की संभावना है, आज छिड़काव न करें।'
      };
    }
    
    if (windSpeed > 15) {
      return {
        canSpray: false,
        reason: 'high_wind',
        message: 'तेज हवा है, छिड़काव के लिए उपयुक्त नहीं है।'
      };
    }
    
    return {
      canSpray: true,
      reason: 'favorable',
      message: 'मौसम छिड़काव के लिए अनुकूल है।'
    };
  }

  /**
   * Get spray advice from weather condition
   */
  getSprayAdviceFromCondition(isRainy, windSpeed) {
    if (isRainy) {
      return {
        canSpray: false,
        reason: 'rain_expected',
        message: 'बारिश की संभावना है, आज छिड़काव न करें।'
      };
    }
    
    if (windSpeed > 15) {
      return {
        canSpray: false,
        reason: 'high_wind',
        message: 'तेज हवा है, छिड़काव के लिए उपयुक्त नहीं है।'
      };
    }
    
    return {
      canSpray: true,
      reason: 'favorable',
      message: 'मौसम छिड़काव के लिए अनुकूल है।'
    };
  }
}

module.exports = new WeatherService();
