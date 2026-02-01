/**
 * Response Generator Service
 * Generates conversational responses in Hindi and English
 */

class ResponseService {
  constructor() {
    this.responses = {
      hindi: {
        // Greetings
        greeting: 'नमस्ते! मैं Annadata AI हूं। मैं आपकी मौसम और मंडी भाव जानने में मदद कर सकता हूं।',
        
        // Onboarding prompts
        askLanguage: 'नमस्ते! कृपया अपनी भाषा चुनें:\n1. हिंदी\n2. English\n3. पंजाबी\n4. मराठी',
        askState: 'कृपया अपना राज्य बताएं। (उदाहरण: उत्तर प्रदेश, मध्य प्रदेश, राजस्थान)',
        askDistrict: 'कृपया अपना जिला या गांव बताएं।',
        askFieldSize: 'आपके खेत का आकार कितना है? (एकड़ या हेक्टेयर में बताएं)',
        askSoilType: 'आपके खेत की मिट्टी कैसी है?\n1. काली मिट्टी\n2. लाल मिट्टी\n3. जलोढ़ मिट्टी\n4. बलुई मिट्टी',
        askSeason: 'अभी कौन सा मौसम है?\n1. खरीफ (जून-अक्टूबर)\n2. रबी (नवंबर-मार्च)\n3. जायद (मार्च-जून)',
        
        // Onboarding complete
        onboardingComplete: 'धन्यवाद! आपकी जानकारी सेव हो गई है। अब आप मुझसे मौसम या मंडी भाव के बारे में पूछ सकते हैं।',
        
        // Weather responses
        weatherInfo: (data) => {
          let response = `आपके क्षेत्र ${data.city} में आज का मौसम:\n`;
          response += `🌡️ तापमान: ${data.temperature}°C\n`;
          response += `💧 नमी: ${data.humidity}%\n`;
          response += `🌤️ स्थिति: ${data.description}\n`;
          
          if (data.isRainy) {
            response += `\n🌧️ आज बारिश की संभावना है।`;
          }
          
          if (data.sprayAdvice) {
            response += `\n\n💊 छिड़काव सलाह: ${data.sprayAdvice.message}`;
          }
          
          return response;
        },
        
        weatherRainWarning: 'आज आपके क्षेत्र में बारिश की संभावना है, इसलिए आज छिड़काव न करें।',
        weatherSprayOk: 'आज मौसम साफ है, आप छिड़काव कर सकते हैं।',
        
        // Market responses
        marketPrice: (data) => {
          let response = `📊 ${data.commodity} का भाव:\n`;
          response += `💰 औसत भाव: ₹${data.averagePrice} ${data.unit}\n`;
          
          if (data.minPrice && data.maxPrice) {
            response += `📉 न्यूनतम: ₹${data.minPrice} | 📈 अधिकतम: ₹${data.maxPrice}\n`;
          }
          
          if (data.district) {
            response += `📍 क्षेत्र: ${data.district}\n`;
          }
          
          response += `📅 अपडेट: ${data.lastUpdated}`;
          
          return response;
        },
        
        // Errors and help
        askCropName: 'किस फसल का भाव जानना है? (उदाहरण: गेहूं, चावल, सरसों, प्याज)',
        locationNeeded: 'कृपया पहले अपना स्थान बताएं ताकि मैं सही जानकारी दे सकूं।',
        apiError: 'माफ कीजिए, अभी जानकारी प्राप्त करने में समस्या है। कृपया थोड़ी देर बाद कोशिश करें।',
        unknownIntent: 'माफ कीजिए, मैं समझ नहीं पाया। आप मुझसे पूछ सकते हैं:\n• "आज मौसम कैसा है?"\n• "गेहूं का भाव क्या है?"\n• "क्या आज छिड़काव करें?"',
        
        help: 'मैं आपकी इन चीजों में मदद कर सकता हूं:\n\n🌤️ मौसम जानने के लिए पूछें:\n• "आज मौसम कैसा है?"\n• "क्या बारिश होगी?"\n• "क्या आज छिड़काव करें?"\n\n💰 मंडी भाव के लिए पूछें:\n• "गेहूं का रेट क्या है?"\n• "प्याज का भाव बताओ"\n• "सरसों की कीमत?"'
      },
      
      english: {
        greeting: 'Hello! I am Annadata AI. I can help you with weather updates and market prices.',
        
        askLanguage: 'Hello! Please select your language:\n1. Hindi\n2. English\n3. Punjabi\n4. Marathi',
        askState: 'Please tell me your state. (e.g., Uttar Pradesh, Madhya Pradesh, Rajasthan)',
        askDistrict: 'Please tell me your district or village.',
        askFieldSize: 'What is the size of your field? (in acres or hectares)',
        askSoilType: 'What type of soil is in your field?\n1. Black Soil\n2. Red Soil\n3. Alluvial Soil\n4. Sandy Soil',
        askSeason: 'What is the current season?\n1. Kharif (June-October)\n2. Rabi (November-March)\n3. Zaid (March-June)',
        
        onboardingComplete: 'Thank you! Your information has been saved. Now you can ask me about weather or market prices.',
        
        weatherInfo: (data) => {
          let response = `Weather in ${data.city} today:\n`;
          response += `🌡️ Temperature: ${data.temperature}°C\n`;
          response += `💧 Humidity: ${data.humidity}%\n`;
          response += `🌤️ Condition: ${data.description}\n`;
          
          if (data.isRainy) {
            response += `\n🌧️ Rain is expected today.`;
          }
          
          if (data.sprayAdvice) {
            response += `\n\n💊 Spray Advice: ${data.sprayAdvice.canSpray ? 'Weather is suitable for spraying.' : 'Do not spray today due to ' + data.sprayAdvice.reason}`;
          }
          
          return response;
        },
        
        weatherRainWarning: 'Rain is expected in your area today, so do not spray today.',
        weatherSprayOk: 'Weather is clear today, you can spray.',
        
        marketPrice: (data) => {
          let response = `📊 ${data.commodity} Price:\n`;
          response += `💰 Average Price: ₹${data.averagePrice} ${data.unit}\n`;
          
          if (data.minPrice && data.maxPrice) {
            response += `📉 Min: ₹${data.minPrice} | 📈 Max: ₹${data.maxPrice}\n`;
          }
          
          if (data.district) {
            response += `📍 Area: ${data.district}\n`;
          }
          
          response += `📅 Updated: ${data.lastUpdated}`;
          
          return response;
        },
        
        askCropName: 'Which crop price do you want to know? (e.g., wheat, rice, mustard, onion)',
        locationNeeded: 'Please tell me your location first so I can provide accurate information.',
        apiError: 'Sorry, there was an issue fetching information. Please try again later.',
        unknownIntent: 'Sorry, I didn\'t understand. You can ask me:\n• "How is the weather today?"\n• "What is the price of wheat?"\n• "Should I spray today?"',
        
        help: 'I can help you with:\n\n🌤️ For weather, ask:\n• "How is the weather today?"\n• "Will it rain?"\n• "Should I spray today?"\n\n💰 For market prices, ask:\n• "What is wheat price?"\n• "Tell me onion rate"\n• "Mustard price?"'
      }
    };
  }

  /**
   * Get response in specified language
   */
  getResponse(key, language = 'hindi', data = null) {
    const lang = this.responses[language] || this.responses['hindi'];
    const response = lang[key];
    
    if (typeof response === 'function' && data) {
      return response(data);
    }
    
    return response || this.responses['hindi'][key] || 'Something went wrong.';
  }

  /**
   * Format weather response
   */
  formatWeatherResponse(weatherData, language = 'hindi') {
    return this.getResponse('weatherInfo', language, weatherData);
  }

  /**
   * Format market price response
   */
  formatMarketResponse(marketData, language = 'hindi') {
    return this.getResponse('marketPrice', language, marketData);
  }

  /**
   * Get onboarding prompt based on step
   */
  getOnboardingPrompt(step, language = 'hindi') {
    const prompts = {
      0: 'askLanguage',
      1: 'askState',
      2: 'askDistrict',
      3: 'askFieldSize',
      4: 'askSoilType',
      5: 'askSeason'
    };
    
    return this.getResponse(prompts[step] || 'askLanguage', language);
  }
}

module.exports = new ResponseService();
