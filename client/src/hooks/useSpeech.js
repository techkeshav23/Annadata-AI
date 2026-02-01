import { useState, useCallback, useEffect, useRef } from 'react';

/**
 * Custom hook for Web Speech API integration
 * Supports Hindi and other Indian languages
 */
export const useSpeech = (language = 'hi-IN') => {
  const [isListening, setIsListening] = useState(false);
  const [transcript, setTranscript] = useState('');
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [error, setError] = useState(null);
  const [isSupported, setIsSupported] = useState(true);
  
  const recognitionRef = useRef(null);
  const synthesisRef = useRef(null);
  
  // Language codes for Indian languages
  const languageCodes = {
    hindi: 'hi-IN',
    english: 'en-IN',
    punjabi: 'pa-IN',
    marathi: 'mr-IN',
    gujarati: 'gu-IN',
    tamil: 'ta-IN',
    telugu: 'te-IN',
    kannada: 'kn-IN',
    bengali: 'bn-IN'
  };

  // Initialize Speech Recognition
  useEffect(() => {
    if (typeof window === 'undefined') return;
    
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    
    if (!SpeechRecognition) {
      setIsSupported(false);
      setError('आपका ब्राउज़र वॉइस इनपुट को सपोर्ट नहीं करता। कृपया Chrome या Edge का उपयोग करें।');
      return;
    }
    
    const recognition = new SpeechRecognition();
    recognition.continuous = false;
    recognition.interimResults = true;
    recognition.lang = languageCodes[language] || language || 'hi-IN';
    recognition.maxAlternatives = 1;
    
    recognition.onstart = () => {
      setIsListening(true);
      setError(null);
    };
    
    recognition.onresult = (event) => {
      let finalTranscript = '';
      let interimTranscript = '';
      
      for (let i = event.resultIndex; i < event.results.length; i++) {
        const transcript = event.results[i][0].transcript;
        if (event.results[i].isFinal) {
          finalTranscript += transcript;
        } else {
          interimTranscript += transcript;
        }
      }
      
      setTranscript(finalTranscript || interimTranscript);
    };
    
    recognition.onerror = (event) => {
      console.error('Speech recognition error:', event.error);
      setIsListening(false);
      
      switch (event.error) {
        case 'not-allowed':
          setError('माइक्रोफोन की अनुमति नहीं है। कृपया ब्राउज़र सेटिंग्स में माइक्रोफोन की अनुमति दें।');
          break;
        case 'no-speech':
          setError('कोई आवाज़ नहीं सुनी गई। कृपया फिर से बोलें।');
          break;
        case 'network':
          setError('नेटवर्क त्रुटि। कृपया इंटरनेट कनेक्शन जांचें।');
          break;
        default:
          setError('वॉइस इनपुट में समस्या। कृपया फिर से कोशिश करें।');
      }
    };
    
    recognition.onend = () => {
      setIsListening(false);
    };
    
    recognitionRef.current = recognition;
    synthesisRef.current = window.speechSynthesis;
    
    return () => {
      if (recognitionRef.current) {
        recognitionRef.current.abort();
      }
      if (synthesisRef.current) {
        synthesisRef.current.cancel();
      }
    };
  }, [language]);

  // Update recognition language when it changes
  useEffect(() => {
    if (recognitionRef.current) {
      recognitionRef.current.lang = languageCodes[language] || language || 'hi-IN';
    }
  }, [language]);

  /**
   * Start listening for voice input
   */
  const startListening = useCallback(() => {
    if (!recognitionRef.current) {
      setError('वॉइस इनपुट उपलब्ध नहीं है');
      return;
    }
    
    setTranscript('');
    setError(null);
    
    try {
      recognitionRef.current.start();
    } catch (err) {
      console.error('Error starting recognition:', err);
      // Recognition might already be running
      if (err.name === 'InvalidStateError') {
        recognitionRef.current.stop();
        setTimeout(() => {
          recognitionRef.current.start();
        }, 100);
      }
    }
  }, []);

  /**
   * Stop listening
   */
  const stopListening = useCallback(() => {
    if (recognitionRef.current && isListening) {
      recognitionRef.current.stop();
    }
  }, [isListening]);

  /**
   * Toggle listening state
   */
  const toggleListening = useCallback(() => {
    if (isListening) {
      stopListening();
    } else {
      startListening();
    }
  }, [isListening, startListening, stopListening]);

  /**
   * Speak text using Text-to-Speech
   */
  const speak = useCallback((text, lang = 'hi-IN') => {
    if (!synthesisRef.current) {
      console.error('Speech synthesis not available');
      return;
    }
    
    // Cancel any ongoing speech
    synthesisRef.current.cancel();
    
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = languageCodes[lang] || lang || 'hi-IN';
    utterance.rate = 0.9; // Slightly slower for clarity
    utterance.pitch = 1;
    utterance.volume = 1;
    
    // Try to find a Hindi voice
    const voices = synthesisRef.current.getVoices();
    const hindiVoice = voices.find(voice => 
      voice.lang.includes('hi') || voice.lang.includes('Hindi')
    );
    
    if (hindiVoice) {
      utterance.voice = hindiVoice;
    }
    
    utterance.onstart = () => {
      setIsSpeaking(true);
    };
    
    utterance.onend = () => {
      setIsSpeaking(false);
    };
    
    utterance.onerror = (event) => {
      // "interrupted" is not a real error - it happens when we cancel speech intentionally
      if (event.error === 'interrupted' || event.error === 'canceled') {
        setIsSpeaking(false);
        return; // Ignore these "errors" - they're expected behavior
      }
      console.error('Speech synthesis error:', event.error);
      setIsSpeaking(false);
    };
    
    synthesisRef.current.speak(utterance);
  }, []);

  /**
   * Stop speaking
   */
  const stopSpeaking = useCallback(() => {
    if (synthesisRef.current) {
      synthesisRef.current.cancel();
      setIsSpeaking(false);
    }
  }, []);

  /**
   * Clear transcript
   */
  const clearTranscript = useCallback(() => {
    setTranscript('');
  }, []);

  /**
   * Clear error
   */
  const clearError = useCallback(() => {
    setError(null);
  }, []);

  return {
    // State
    isListening,
    transcript,
    isSpeaking,
    error,
    isSupported,
    
    // Actions
    startListening,
    stopListening,
    toggleListening,
    speak,
    stopSpeaking,
    clearTranscript,
    clearError
  };
};

export default useSpeech;
