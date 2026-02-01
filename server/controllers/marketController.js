const marketService = require('../services/marketService');
const FarmerProfile = require('../models/FarmerProfile');
const responseService = require('../services/responseService');

/**
 * Get market prices for a commodity
 */
exports.getMarketPrice = async (req, res) => {
  try {
    const { sessionId, commodity, state, district } = req.query;
    
    if (!commodity) {
      return res.status(400).json({
        success: false,
        message: responseService.getResponse('askCropName', 'hindi'),
        messageEn: responseService.getResponse('askCropName', 'english')
      });
    }
    
    let location = { state, district };
    let language = 'hindi';
    
    // Get location and language from farmer profile if available
    if (sessionId) {
      const profile = await FarmerProfile.findOne({ sessionId });
      if (profile) {
        language = profile.language || 'hindi';
        if (profile.location) {
          location = {
            state: state || profile.location.state,
            district: district || profile.location.district
          };
        }
      }
    }
    
    const marketData = await marketService.getMarketPrice(
      commodity,
      location.state,
      location.district
    );
    
    const formattedResponse = responseService.formatMarketResponse(marketData, language);
    
    res.json({
      success: true,
      data: marketData,
      message: formattedResponse,
      language
    });
    
  } catch (error) {
    console.error('Market Controller Error:', error);
    res.status(500).json({
      success: false,
      message: responseService.getResponse('apiError', 'hindi'),
      error: error.message
    });
  }
};

/**
 * Get list of available commodities
 */
exports.getCommodities = async (req, res) => {
  try {
    const commodities = marketService.getAvailableCommodities();
    
    res.json({
      success: true,
      data: commodities
    });
    
  } catch (error) {
    console.error('Commodities Error:', error);
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
};
