import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { getSession, updateProfile, clearSession as clearApiSession } from '../services/api';

const UserContext = createContext(null);

export const UserProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [profile, setProfile] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isOnboardingComplete, setIsOnboardingComplete] = useState(false);
  const [error, setError] = useState(null);

  // Initialize session on mount
  useEffect(() => {
    initializeSession();
  }, []);

  const initializeSession = async () => {
    try {
      setIsLoading(true);
      setError(null);
      const sessionData = await getSession();
      
      if (sessionData) {
        setUser({
          sessionId: sessionData.sessionId,
          language: sessionData.profile?.language || 'hindi'
        });
        
        if (sessionData.isOnboardingComplete) {
          setIsOnboardingComplete(true);
          setProfile(sessionData.profile);
        }
      }
    } catch (err) {
      console.error('Session initialization error:', err);
      setError('सर्वर से कनेक्ट नहीं हो पा रहा।');
    } finally {
      setIsLoading(false);
    }
  };

  const updateUserProfile = useCallback(async (updates) => {
    try {
      setError(null);
      const response = await updateProfile(updates);
      if (response.success) {
        setProfile(prev => ({ ...prev, ...updates }));
        return { success: true };
      }
      return { success: false, error: response.message };
    } catch (err) {
      console.error('Profile update error:', err);
      setError('प्रोफाइल अपडेट में समस्या');
      return { success: false, error: err.message };
    }
  }, []);

  const setLanguage = useCallback((language) => {
    setUser(prev => prev ? { ...prev, language } : null);
    if (profile) {
      updateUserProfile({ language });
    }
  }, [profile, updateUserProfile]);

  const completeOnboarding = useCallback((profileData) => {
    setIsOnboardingComplete(true);
    setProfile(profileData);
  }, []);

  const logout = useCallback(() => {
    clearApiSession();
    setUser(null);
    setProfile(null);
    setIsOnboardingComplete(false);
    // Reinitialize with new session
    initializeSession();
  }, []);

  const clearError = useCallback(() => {
    setError(null);
  }, []);

  const value = {
    user,
    profile,
    isLoading,
    isOnboardingComplete,
    error,
    setLanguage,
    updateUserProfile,
    completeOnboarding,
    logout,
    clearError,
    refreshSession: initializeSession
  };

  return (
    <UserContext.Provider value={value}>
      {children}
    </UserContext.Provider>
  );
};

export const useUser = () => {
  const context = useContext(UserContext);
  if (!context) {
    throw new Error('useUser must be used within a UserProvider');
  }
  return context;
};

export default UserProvider;
