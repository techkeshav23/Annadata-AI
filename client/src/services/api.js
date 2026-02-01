import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_URL || '/api';

// Create axios instance
const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 30000,
  headers: {
    'Content-Type': 'application/json'
  }
});

// Session management
let currentSessionId = localStorage.getItem('kisan_session_id');

/**
 * Get or create session
 */
export const getSession = async () => {
  try {
    const response = await api.get('/chat/session', {
      params: { sessionId: currentSessionId }
    });
    
    if (response.data.sessionId) {
      currentSessionId = response.data.sessionId;
      localStorage.setItem('kisan_session_id', currentSessionId);
    }
    
    return response.data;
  } catch (error) {
    console.error('Session error:', error);
    throw error;
  }
};

/**
 * Send chat message
 */
export const sendMessage = async (message, language = 'hindi') => {
  try {
    const response = await api.post('/chat', {
      sessionId: currentSessionId,
      message,
      language
    });
    
    // Update session ID if returned
    if (response.data.sessionId) {
      currentSessionId = response.data.sessionId;
      localStorage.setItem('kisan_session_id', currentSessionId);
    }
    
    return response.data;
  } catch (error) {
    console.error('Chat error:', error);
    throw error;
  }
};

/**
 * Get weather data
 */
export const getWeather = async (city, state) => {
  try {
    const response = await api.get('/weather', {
      params: {
        sessionId: currentSessionId,
        city,
        state
      }
    });
    return response.data;
  } catch (error) {
    console.error('Weather error:', error);
    throw error;
  }
};

/**
 * Get spray advice
 */
export const getSprayAdvice = async () => {
  try {
    const response = await api.get('/weather/spray-advice', {
      params: { sessionId: currentSessionId }
    });
    return response.data;
  } catch (error) {
    console.error('Spray advice error:', error);
    throw error;
  }
};

/**
 * Get market prices
 */
export const getMarketPrice = async (commodity, state, district) => {
  try {
    const response = await api.get('/market', {
      params: {
        sessionId: currentSessionId,
        commodity,
        state,
        district
      }
    });
    return response.data;
  } catch (error) {
    console.error('Market price error:', error);
    throw error;
  }
};

/**
 * Get available commodities
 */
export const getCommodities = async () => {
  try {
    const response = await api.get('/market/commodities');
    return response.data;
  } catch (error) {
    console.error('Commodities error:', error);
    throw error;
  }
};

/**
 * Update farmer profile
 */
export const updateProfile = async (updates) => {
  try {
    const response = await api.put(`/chat/profile/${currentSessionId}`, updates);
    return response.data;
  } catch (error) {
    console.error('Profile update error:', error);
    throw error;
  }
};

/**
 * Get conversation history
 */
export const getConversationHistory = async () => {
  try {
    const response = await api.get(`/chat/history/${currentSessionId}`);
    return response.data;
  } catch (error) {
    console.error('History error:', error);
    throw error;
  }
};

/**
 * Health check
 */
export const healthCheck = async () => {
  try {
    const response = await api.get('/health');
    return response.data;
  } catch (error) {
    console.error('Health check error:', error);
    throw error;
  }
};

/**
 * Get current session ID
 */
export const getSessionId = () => currentSessionId;

/**
 * Clear session
 */
export const clearSession = () => {
  currentSessionId = null;
  localStorage.removeItem('kisan_session_id');
};

export default {
  getSession,
  sendMessage,
  getWeather,
  getSprayAdvice,
  getMarketPrice,
  getCommodities,
  updateProfile,
  getConversationHistory,
  healthCheck,
  getSessionId,
  clearSession
};
