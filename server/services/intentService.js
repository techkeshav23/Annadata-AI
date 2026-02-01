/**
 * Intent Detection Service
 * Logic-based keyword matching for intent recognition
 * No ML models - purely rule-based
 */

class IntentService {
  constructor() {
    // Weather-related keywords in Hindi and English
    this.weatherKeywords = [
      // Hindi
      'मौसम', 'बारिश', 'बरसात', 'पानी', 'धूप', 'तापमान', 'गर्मी', 'ठंड', 'सर्दी',
      'हवा', 'आंधी', 'तूफान', 'बादल', 'छिड़काव', 'स्प्रे', 'दवाई', 'कोहरा', 'ओला',
      // Hindi Transliterated
      'mausam', 'barish', 'baarish', 'pani', 'dhoop', 'tapmaan', 'garmi', 'thand', 'sardi',
      'hawa', 'aandhi', 'toofan', 'badal', 'chhidkav', 'spray', 'dawai', 'kohra', 'ola',
      // English
      'weather', 'rain', 'temperature', 'hot', 'cold', 'wind', 'storm', 'cloud', 'spray',
      'forecast', 'humidity', 'sunny', 'cloudy'
    ];

    // Market price-related keywords
    this.marketKeywords = [
      // Hindi
      'भाव', 'दाम', 'रेट', 'कीमत', 'मूल्य', 'मंडी', 'बाजार', 'बेचना', 'खरीदना',
      'क्विंटल', 'किलो', 'फसल',
      // Hindi Transliterated
      'bhav', 'daam', 'rate', 'keemat', 'mulya', 'mandi', 'bazaar', 'bazar', 'bechna',
      'kharidna', 'quintal', 'kilo', 'fasal',
      // English
      'price', 'cost', 'market', 'sell', 'buy', 'crop', 'rate'
    ];

    // Crop names for market intent detection
    this.cropNames = [
      // Hindi
      'गेहूं', 'गेहू', 'चावल', 'धान', 'सरसों', 'चना', 'मक्का', 'सोयाबीन', 'कपास',
      'गन्ना', 'प्याज', 'आलू', 'टमाटर', 'मूंग', 'उड़द', 'अरहर', 'बाजरा', 'ज्वार',
      // Hindi Transliterated
      'gehu', 'gehun', 'chawal', 'dhan', 'sarson', 'chana', 'makka', 'soyabean',
      'kapas', 'ganna', 'pyaj', 'aloo', 'tamatar', 'moong', 'urad', 'arhar', 'bajra', 'jowar',
      // English
      'wheat', 'rice', 'paddy', 'mustard', 'gram', 'maize', 'soybean', 'cotton',
      'sugarcane', 'onion', 'potato', 'tomato'
    ];

    // Greeting keywords
    this.greetingKeywords = [
      'नमस्ते', 'नमस्कार', 'हेलो', 'हाय', 'जय हिंद', 'राम राम', 'सत श्री अकाल',
      'namaste', 'namaskar', 'hello', 'hi', 'hey', 'jai hind', 'ram ram',
      'good morning', 'good afternoon', 'good evening', 'shubh'
    ];

    // Help keywords
    this.helpKeywords = [
      'मदद', 'सहायता', 'कैसे', 'क्या कर सकते', 'बताओ', 'समझाओ',
      'madad', 'sahayata', 'kaise', 'kya kar sakte', 'batao', 'samjhao',
      'help', 'how', 'what can you do', 'explain', 'guide'
    ];
  }

  /**
   * Detect intent from user input
   * @param {string} text - User input text
   * @returns {object} Detected intent and extracted entities
   */
  detectIntent(text) {
    const normalizedText = text.toLowerCase().trim();
    
    // Check for greeting first
    if (this.matchesKeywords(normalizedText, this.greetingKeywords)) {
      return {
        intent: 'greeting',
        confidence: 0.9,
        entities: {}
      };
    }

    // Check for help request
    if (this.matchesKeywords(normalizedText, this.helpKeywords)) {
      return {
        intent: 'help',
        confidence: 0.9,
        entities: {}
      };
    }

    // Check for weather intent
    const weatherMatch = this.matchesKeywords(normalizedText, this.weatherKeywords);
    const marketMatch = this.matchesKeywords(normalizedText, this.marketKeywords);
    const hasCropName = this.extractCropName(normalizedText);

    // If both weather and market keywords exist, determine based on context
    if (weatherMatch && marketMatch) {
      // If asking about spray/छिड़काव, it's weather related
      if (normalizedText.includes('छिड़काव') || normalizedText.includes('spray') || 
          normalizedText.includes('chhidkav')) {
        return {
          intent: 'weather',
          confidence: 0.8,
          entities: { wantsSprayAdvice: true }
        };
      }
      // If crop name is present, likely asking about price
      if (hasCropName) {
        return {
          intent: 'market_price',
          confidence: 0.8,
          entities: { crop: hasCropName }
        };
      }
    }

    // Weather intent
    if (weatherMatch) {
      const wantsSprayAdvice = normalizedText.includes('छिड़काव') || 
                               normalizedText.includes('spray') ||
                               normalizedText.includes('chhidkav') ||
                               normalizedText.includes('दवाई') ||
                               normalizedText.includes('dawai');
      return {
        intent: 'weather',
        confidence: 0.85,
        entities: { wantsSprayAdvice }
      };
    }

    // Market intent
    if (marketMatch || hasCropName) {
      return {
        intent: 'market_price',
        confidence: 0.85,
        entities: { crop: hasCropName }
      };
    }

    // Unknown intent
    return {
      intent: 'unknown',
      confidence: 0.3,
      entities: {}
    };
  }

  /**
   * Check if text contains any of the keywords
   */
  matchesKeywords(text, keywords) {
    return keywords.some(keyword => text.includes(keyword.toLowerCase()));
  }

  /**
   * Extract crop name from text
   */
  extractCropName(text) {
    const normalizedText = text.toLowerCase();
    for (const crop of this.cropNames) {
      if (normalizedText.includes(crop.toLowerCase())) {
        return crop;
      }
    }
    return null;
  }

  /**
   * Extract location from text
   */
  extractLocation(text) {
    // Common state names
    const states = [
      'उत्तर प्रदेश', 'मध्य प्रदेश', 'राजस्थान', 'पंजाब', 'हरियाणा', 'बिहार',
      'महाराष्ट्र', 'गुजरात', 'कर्नाटक', 'तमिलनाडु', 'आंध्र प्रदेश', 'तेलंगाना',
      'uttar pradesh', 'madhya pradesh', 'rajasthan', 'punjab', 'haryana', 'bihar',
      'maharashtra', 'gujarat', 'karnataka', 'tamil nadu', 'andhra pradesh', 'telangana',
      'up', 'mp', 'raj'
    ];

    const normalizedText = text.toLowerCase();
    for (const state of states) {
      if (normalizedText.includes(state.toLowerCase())) {
        return { state };
      }
    }
    return null;
  }

  /**
   * Determine if user input is affirmative
   */
  isAffirmative(text) {
    const affirmativeWords = [
      'हां', 'हाँ', 'जी', 'जी हां', 'ठीक है', 'सही', 'बिल्कुल', 'ok', 'okay',
      'yes', 'yeah', 'yep', 'sure', 'correct', 'right', 'theek', 'thik'
    ];
    return this.matchesKeywords(text.toLowerCase(), affirmativeWords);
  }

  /**
   * Determine if user input is negative
   */
  isNegative(text) {
    const negativeWords = [
      'नहीं', 'ना', 'नही', 'मत', 'no', 'nope', 'nahi', 'na', 'mat'
    ];
    return this.matchesKeywords(text.toLowerCase(), negativeWords);
  }
}

module.exports = new IntentService();
