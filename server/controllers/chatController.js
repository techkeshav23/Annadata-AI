const FarmerProfile = require('../models/FarmerProfile');
const Conversation = require('../models/Conversation');
const intentService = require('../services/intentService');
const weatherService = require('../services/weatherService');
const marketService = require('../services/marketService');
const responseService = require('../services/responseService');
const { v4: uuidv4 } = require('uuid');

/**
 * Process chat message and generate response
 */
exports.processMessage = async (req, res) => {
  try {
    const { sessionId, message, language } = req.body;
    
    if (!message) {
      return res.status(400).json({
        success: false,
        message: 'Message is required'
      });
    }
    
    // Get or create farmer profile
    let profile = await FarmerProfile.findOne({ sessionId });
    const currentLanguage = language || (profile ? profile.language : 'hindi');
    
    // Check if onboarding is complete
    if (!profile || !profile.isOnboardingComplete) {
      const onboardingResponse = await handleOnboarding(sessionId, message, profile);
      return res.json(onboardingResponse);
    }
    
    // Detect intent from message
    const intentResult = intentService.detectIntent(message);
    
    let response;
    let data = null;
    
    switch (intentResult.intent) {
      case 'greeting':
        response = responseService.getResponse('greeting', currentLanguage);
        break;
        
      case 'help':
        response = responseService.getResponse('help', currentLanguage);
        break;
        
      case 'weather':
        const weatherData = await weatherService.getWeather(
          profile.location.district || profile.location.village,
          profile.location.state
        );
        data = weatherData;
        
        if (intentResult.entities.wantsSprayAdvice) {
          response = weatherData.sprayAdvice.message + '\n\n' + 
                     responseService.formatWeatherResponse(weatherData, currentLanguage);
        } else {
          response = responseService.formatWeatherResponse(weatherData, currentLanguage);
        }
        break;
        
      case 'market_price':
        const crop = intentResult.entities.crop || extractCropFromMessage(message);
        
        if (!crop) {
          response = responseService.getResponse('askCropName', currentLanguage);
          break;
        }
        
        const marketData = await marketService.getMarketPrice(
          crop,
          profile.location.state,
          profile.location.district
        );
        data = marketData;
        response = responseService.formatMarketResponse(marketData, currentLanguage);
        break;
        
      default:
        response = responseService.getResponse('unknownIntent', currentLanguage);
    }
    
    // Save conversation
    await saveConversation(sessionId, message, response, intentResult.intent, currentLanguage);
    
    res.json({
      success: true,
      intent: intentResult.intent,
      confidence: intentResult.confidence,
      message: response,
      data,
      language: currentLanguage,
      sessionId
    });
    
  } catch (error) {
    console.error('Chat Controller Error:', error);
    res.status(500).json({
      success: false,
      message: responseService.getResponse('apiError', 'hindi'),
      error: error.message
    });
  }
};

/**
 * Handle onboarding flow
 */
async function handleOnboarding(sessionId, message, profile) {
  // Create new profile if doesn't exist
  if (!profile) {
    profile = new FarmerProfile({
      sessionId: sessionId || uuidv4(),
      onboardingStep: 0
    });
    await profile.save();
    
    return {
      success: true,
      isOnboarding: true,
      step: 0,
      message: responseService.getOnboardingPrompt(0, 'hindi'),
      sessionId: profile.sessionId
    };
  }
  
  const step = profile.onboardingStep;
  let nextStep = step + 1;
  let response;
  
  switch (step) {
    case 0: // Language selection
      const languageMap = {
        '1': 'hindi', 'hindi': 'hindi', 'हिंदी': 'hindi',
        '2': 'english', 'english': 'english', 'अंग्रेजी': 'english',
        '3': 'punjabi', 'punjabi': 'punjabi', 'पंजाबी': 'punjabi',
        '4': 'marathi', 'marathi': 'marathi', 'मराठी': 'marathi'
      };
      profile.language = languageMap[message.toLowerCase().trim()] || 'hindi';
      break;
      
    case 1: // State
      profile.location.state = message.trim();
      break;
      
    case 2: // District/Village
      profile.location.district = message.trim();
      break;
      
    case 3: // Field size
      const sizeMatch = message.match(/(\d+\.?\d*)/);
      if (sizeMatch) {
        profile.fieldSize.value = parseFloat(sizeMatch[1]);
        profile.fieldSize.unit = message.toLowerCase().includes('hectare') ? 'hectares' : 'acres';
      }
      break;
      
    case 4: // Soil type
      const soilMap = {
        '1': 'black', 'काली': 'black', 'black': 'black', 'kali': 'black',
        '2': 'red', 'लाल': 'red', 'red': 'red', 'lal': 'red',
        '3': 'alluvial', 'जलोढ़': 'alluvial', 'alluvial': 'alluvial', 'jalodh': 'alluvial',
        '4': 'sandy', 'बलुई': 'sandy', 'sandy': 'sandy', 'balui': 'sandy'
      };
      profile.soilType = soilMap[message.toLowerCase().trim()] || 'alluvial';
      break;
      
    case 5: // Season
      const seasonMap = {
        '1': 'kharif', 'खरीफ': 'kharif', 'kharif': 'kharif',
        '2': 'rabi', 'रबी': 'rabi', 'rabi': 'rabi',
        '3': 'zaid', 'जायद': 'zaid', 'zaid': 'zaid'
      };
      profile.currentSeason = seasonMap[message.toLowerCase().trim()] || 'rabi';
      profile.isOnboardingComplete = true;
      break;
  }
  
  profile.onboardingStep = nextStep;
  await profile.save();
  
  if (profile.isOnboardingComplete) {
    response = responseService.getResponse('onboardingComplete', profile.language);
    return {
      success: true,
      isOnboarding: false,
      isComplete: true,
      message: response,
      sessionId: profile.sessionId,
      profile: {
        language: profile.language,
        location: profile.location,
        fieldSize: profile.fieldSize,
        soilType: profile.soilType,
        currentSeason: profile.currentSeason
      }
    };
  }
  
  response = responseService.getOnboardingPrompt(nextStep, profile.language);
  
  return {
    success: true,
    isOnboarding: true,
    step: nextStep,
    message: response,
    sessionId: profile.sessionId
  };
}

/**
 * Extract crop name from message
 */
function extractCropFromMessage(message) {
  return intentService.extractCropName ? intentService.extractCropName(message) : null;
}

/**
 * Save conversation to database
 */
async function saveConversation(sessionId, userMessage, botResponse, intent, language) {
  try {
    let conversation = await Conversation.findOne({ sessionId });
    
    if (!conversation) {
      conversation = new Conversation({
        sessionId,
        messages: []
      });
    }
    
    conversation.messages.push(
      { role: 'user', text: userMessage, intent, language },
      { role: 'bot', text: botResponse, intent, language }
    );
    
    await conversation.save();
  } catch (error) {
    console.error('Error saving conversation:', error);
  }
}

/**
 * Get or create session
 */
exports.getSession = async (req, res) => {
  try {
    const { sessionId } = req.query;
    
    if (sessionId) {
      const profile = await FarmerProfile.findOne({ sessionId });
      
      if (profile) {
        return res.json({
          success: true,
          sessionId,
          isOnboardingComplete: profile.isOnboardingComplete,
          onboardingStep: profile.onboardingStep,
          profile: profile.isOnboardingComplete ? {
            language: profile.language,
            location: profile.location,
            fieldSize: profile.fieldSize,
            soilType: profile.soilType,
            currentSeason: profile.currentSeason
          } : null
        });
      }
    }
    
    // Create new session
    const newSessionId = uuidv4();
    const newProfile = new FarmerProfile({
      sessionId: newSessionId,
      onboardingStep: 0
    });
    await newProfile.save();
    
    res.json({
      success: true,
      sessionId: newSessionId,
      isOnboardingComplete: false,
      onboardingStep: 0,
      message: responseService.getOnboardingPrompt(0, 'hindi')
    });
    
  } catch (error) {
    console.error('Session Error:', error);
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
};

/**
 * Update farmer profile
 */
exports.updateProfile = async (req, res) => {
  try {
    const { sessionId } = req.params;
    const updates = req.body;
    
    const profile = await FarmerProfile.findOneAndUpdate(
      { sessionId },
      { $set: updates },
      { new: true }
    );
    
    if (!profile) {
      return res.status(404).json({
        success: false,
        message: 'Profile not found'
      });
    }
    
    res.json({
      success: true,
      profile
    });
    
  } catch (error) {
    console.error('Update Profile Error:', error);
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
};

/**
 * Get conversation history
 */
exports.getConversationHistory = async (req, res) => {
  try {
    const { sessionId } = req.params;
    
    const conversation = await Conversation.findOne({ sessionId });
    
    res.json({
      success: true,
      messages: conversation ? conversation.messages : []
    });
    
  } catch (error) {
    console.error('Conversation History Error:', error);
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
};
