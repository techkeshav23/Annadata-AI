const axios = require('axios');

class MarketService {
  constructor() {
    this.mandiApiUrl = process.env.MANDI_API_URL;
    this.mandiApiKey = process.env.MANDI_API_KEY;
  }

  /**
   * Get market prices for a commodity
   * @param {string} commodity - Crop name (e.g., wheat, rice)
   * @param {string} state - State name
   * @param {string} district - District name
   * @returns {object} Market price data
   */
  async getMarketPrice(commodity, state = '', district = '') {
    try {
      const response = await axios.get(this.mandiApiUrl, {
        params: {
          'api-key': this.mandiApiKey,
          format: 'json',
          limit: 10,
          filters: this.buildFilters(commodity, state, district)
        },
        timeout: 15000
      });

      if (response.data && response.data.records && response.data.records.length > 0) {
        return this.formatMarketResponse(response.data.records, commodity);
      }

      // If no data found, return mock data for demo
      return this.getMockMarketData(commodity, district);
    } catch (error) {
      console.error('Market API Error:', error.message);
      // Return mock data as fallback
      return this.getMockMarketData(commodity, district);
    }
  }

  /**
   * Build filter string for API
   */
  buildFilters(commodity, state, district) {
    const filters = [];
    
    if (commodity) {
      filters.push(`commodity:${this.translateCropName(commodity)}`);
    }
    if (state) {
      filters.push(`state:${state}`);
    }
    if (district) {
      filters.push(`district:${district}`);
    }
    
    return filters.join(',');
  }

  /**
   * Translate Hindi crop names to English
   */
  translateCropName(name) {
    const cropTranslations = {
      'गेहूं': 'Wheat',
      'गेहू': 'Wheat',
      'gehu': 'Wheat',
      'gehun': 'Wheat',
      'चावल': 'Rice',
      'chawal': 'Rice',
      'धान': 'Paddy',
      'dhan': 'Paddy',
      'सरसों': 'Mustard',
      'sarson': 'Mustard',
      'चना': 'Gram',
      'chana': 'Gram',
      'मक्का': 'Maize',
      'makka': 'Maize',
      'सोयाबीन': 'Soyabean',
      'soyabean': 'Soyabean',
      'कपास': 'Cotton',
      'kapas': 'Cotton',
      'गन्ना': 'Sugarcane',
      'ganna': 'Sugarcane',
      'प्याज': 'Onion',
      'pyaj': 'Onion',
      'आलू': 'Potato',
      'aloo': 'Potato',
      'टमाटर': 'Tomato',
      'tamatar': 'Tomato',
      'मूंग': 'Moong',
      'moong': 'Moong',
      'उड़द': 'Urad',
      'urad': 'Urad',
      'अरहर': 'Arhar',
      'arhar': 'Arhar',
      'बाजरा': 'Bajra',
      'bajra': 'Bajra',
      'ज्वार': 'Jowar',
      'jowar': 'Jowar'
    };

    const lowerName = name.toLowerCase().trim();
    return cropTranslations[lowerName] || cropTranslations[name] || name;
  }

  /**
   * Format market API response
   */
  formatMarketResponse(records, commodity) {
    const prices = records.map(record => ({
      market: record.market || record.market_name || 'N/A',
      district: record.district || 'N/A',
      state: record.state || 'N/A',
      commodity: record.commodity || commodity,
      minPrice: record.min_price || record.minimum_price || 0,
      maxPrice: record.max_price || record.maximum_price || 0,
      modalPrice: record.modal_price || 0,
      arrivalDate: record.arrival_date || new Date().toLocaleDateString('hi-IN')
    }));

    // Get average price
    const avgPrice = Math.round(
      prices.reduce((sum, p) => sum + (parseInt(p.modalPrice) || 0), 0) / prices.length
    );

    return {
      success: true,
      commodity: commodity,
      averagePrice: avgPrice,
      unit: 'प्रति क्विंटल',
      prices: prices.slice(0, 5),
      lastUpdated: new Date().toLocaleDateString('hi-IN')
    };
  }

  /**
   * Mock market data for demo/fallback
   */
  getMockMarketData(commodity, district) {
    const mockPrices = {
      'wheat': { min: 2000, max: 2400, modal: 2200 },
      'rice': { min: 1800, max: 2200, modal: 2000 },
      'paddy': { min: 1800, max: 2100, modal: 1950 },
      'mustard': { min: 4800, max: 5200, modal: 5000 },
      'gram': { min: 4500, max: 5000, modal: 4750 },
      'maize': { min: 1800, max: 2100, modal: 1950 },
      'soyabean': { min: 3800, max: 4200, modal: 4000 },
      'cotton': { min: 5500, max: 6500, modal: 6000 },
      'onion': { min: 800, max: 1500, modal: 1200 },
      'potato': { min: 500, max: 1000, modal: 750 },
      'tomato': { min: 1000, max: 2500, modal: 1500 }
    };

    const translatedCrop = this.translateCropName(commodity).toLowerCase();
    const priceData = mockPrices[translatedCrop] || { min: 1500, max: 2500, modal: 2000 };

    return {
      success: true,
      commodity: commodity,
      averagePrice: priceData.modal,
      minPrice: priceData.min,
      maxPrice: priceData.max,
      unit: 'प्रति क्विंटल',
      district: district || 'आपके जिले',
      isMockData: true,
      lastUpdated: new Date().toLocaleDateString('hi-IN')
    };
  }

  /**
   * Get list of available commodities
   */
  getAvailableCommodities() {
    return [
      { hindi: 'गेहूं', english: 'Wheat' },
      { hindi: 'चावल', english: 'Rice' },
      { hindi: 'धान', english: 'Paddy' },
      { hindi: 'सरसों', english: 'Mustard' },
      { hindi: 'चना', english: 'Gram' },
      { hindi: 'मक्का', english: 'Maize' },
      { hindi: 'सोयाबीन', english: 'Soyabean' },
      { hindi: 'कपास', english: 'Cotton' },
      { hindi: 'प्याज', english: 'Onion' },
      { hindi: 'आलू', english: 'Potato' },
      { hindi: 'टमाटर', english: 'Tomato' }
    ];
  }
}

module.exports = new MarketService();
