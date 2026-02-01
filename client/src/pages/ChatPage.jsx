import React, { useState, useEffect, useRef, useCallback } from 'react';
import { FaPaperPlane, FaVolumeUp, FaVolumeMute, FaMicrophone, FaMicrophoneSlash, FaStop } from 'react-icons/fa';
import useSpeech from '../hooks/useSpeech';
import { sendMessage } from '../services/api';
import { useUser } from '../context/UserContext';
import { Spinner } from '../components/common/LoadingStates';

const ChatPage = () => {
  const { user, profile, isOnboardingComplete, completeOnboarding } = useUser();
  const [messages, setMessages] = useState([]);
  const [inputText, setInputText] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isTTSEnabled, setIsTTSEnabled] = useState(true);
  const [isInitialized, setIsInitialized] = useState(false);
  
  const language = user?.language || 'hindi';
  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);
  
  const {
    isListening,
    transcript,
    isSupported,
    toggleListening,
    speak,
    stopSpeaking,
    clearTranscript
  } = useSpeech(language);

  // Initialize chat with welcome message
  useEffect(() => {
    if (!isInitialized) {
      addBotMessage('नमस्ते! 🙏 मैं Annadata AI हूं। आज मैं आपकी क्या मदद कर सकता हूं?');
      setIsInitialized(true);
    }
  }, [isInitialized]);

  useEffect(() => {
    if (transcript && !isListening) {
      setInputText(transcript);
      handleSend(transcript);
      clearTranscript();
    }
  }, [transcript, isListening]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const addBotMessage = useCallback((text) => {
    setMessages(prev => [...prev, {
      id: Date.now(),
      text,
      isUser: false,
      timestamp: new Date()
    }]);
    if (isTTSEnabled && text) {
      speak(text, language);
    }
  }, [isTTSEnabled, language, speak]);

  const addUserMessage = useCallback((text) => {
    setMessages(prev => [...prev, {
      id: Date.now(),
      text,
      isUser: true,
      timestamp: new Date()
    }]);
  }, []);

  const handleSend = async (text = inputText) => {
    if (!text.trim() || isLoading) return;
    
    const messageText = text.trim();
    addUserMessage(messageText);
    setInputText('');
    setIsLoading(true);
    
    try {
      const response = await sendMessage(messageText, language);
      if (response.isComplete) {
        completeOnboarding(response.profile);
      }
      addBotMessage(response.message);
    } catch (err) {
      addBotMessage('माफ कीजिए, कुछ गड़बड़ हो गई। कृपया फिर से कोशिश करें।');
    } finally {
      setIsLoading(false);
      setTimeout(() => inputRef.current?.focus(), 100);
    }
  };

  const quickActions = [
    { label: '🌤️ आज का मौसम', query: 'आज का मौसम कैसा है?' },
    { label: '📊 गेहूं का भाव', query: 'गेहूं का भाव क्या है?' },
    { label: '🌾 धान का भाव', query: 'धान का भाव बताओ' },
    { label: '🍅 सब्जी भाव', query: 'सब्जियों के भाव' },
  ];

  return (
    <div className="flex flex-col h-[calc(100dvh-140px)] lg:h-[calc(100vh-100px)] max-w-5xl mx-auto p-2 lg:p-6 w-full mb-20 lg:mb-0">
      <div className="flex flex-col h-full bg-white rounded-3xl shadow-2xl shadow-neutral-200/50 border border-neutral-100 overflow-hidden relative">
      
      {/* Background Decor */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-primary-50 rounded-full blur-3xl opacity-50 -z-0 translate-x-1/2 -translate-y-1/2"></div>
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-secondary-50 rounded-full blur-3xl opacity-50 -z-0 -translate-x-1/2 translate-y-1/2"></div>

      {/* Chat Header */}
      <div className="relative bg-white/80 backdrop-blur-md border-b border-neutral-100 px-6 py-4 shrink-0 z-10 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-primary-500 to-primary-600 rounded-xl flex items-center justify-center shadow-lg shadow-primary-500/20 text-white">
              <span className="text-xl">🤖</span>
            </div>
            <div>
              <h2 className="font-bold text-neutral-900 text-base">Annadata AI</h2>
              <div className="flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse shadow-[0_0_8px_rgba(34,197,94,0.6)]"></span>
                <span className="text-xs text-neutral-500 font-medium">Online • Hindi/English</span>
              </div>
            </div>
          </div>
          
          <button
            onClick={() => { stopSpeaking(); setIsTTSEnabled(!isTTSEnabled); }}
            className={`p-2.5 rounded-xl transition-all duration-200 ${isTTSEnabled ? 'bg-primary-50 text-primary-600 hover:bg-primary-100' : 'bg-neutral-100 text-neutral-400 hover:bg-neutral-200'}`}
            title={isTTSEnabled ? "आवाज़ बंद करें" : "आवाज़ चालू करें"}
          >
            {isTTSEnabled ? <FaVolumeUp className="w-4 h-4" /> : <FaVolumeMute className="w-4 h-4" />}
          </button>
      </div>

      {/* Messages */}
      <div className="relative flex-1 overflow-y-auto p-4 lg:p-6 space-y-6 scrollbar-thin scroll-smooth bg-neutral-50/50">
        {messages.length === 0 && (
          <div className="flex flex-col items-center justify-center h-full text-center pb-20 fade-in">
            <div className="w-20 h-20 bg-gradient-to-tr from-primary-50 to-white rounded-3xl flex items-center justify-center mb-6 shadow-sm border border-primary-100">
              <span className="text-4xl">👋</span>
            </div>
            <h3 className="text-xl font-bold text-neutral-900 mb-2">नमस्ते! मैं आपकी कैसे मदद कर सकता हूँ?</h3>
            <p className="text-neutral-500 text-sm max-w-sm mx-auto leading-relaxed">
              मौसम, मण्डी भाव, या खेती से जुड़े सवाल पूछें।
            </p>
          </div>
        )}
        
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex ${msg.isUser ? 'justify-end' : 'justify-start'} animate-fade-in-up`}
          >
            <div
              className={`max-w-[85%] lg:max-w-[65%] px-5 py-3.5 rounded-2xl shadow-sm ${
                msg.isUser
                  ? 'bg-gradient-to-br from-primary-600 to-primary-700 text-white rounded-tr-sm'
                  : 'bg-white text-neutral-800 border border-neutral-100 rounded-tl-sm'
              }`}
            >
              <p className="text-sm lg:text-[15px] leading-relaxed whitespace-pre-wrap break-words">{msg.text}</p>
              <div className={`flex items-center justify-end gap-1 mt-1.5 ${msg.isUser ? 'text-primary-100' : 'text-neutral-400'}`}>
                <span className="text-[10px] font-medium opacity-80">
                   {msg.timestamp.toLocaleTimeString('hi-IN', { hour: '2-digit', minute: '2-digit' })}
                </span>
              </div>
            </div>
          </div>
        ))}
        
        {isLoading && (
          <div className="flex justify-start animate-pulse">
            <div className="bg-white px-4 py-3 rounded-2xl rounded-tl-sm shadow-sm border border-neutral-100">
              <div className="flex gap-1.5 items-center">
                <span className="w-2 h-2 bg-neutral-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></span>
                <span className="w-2 h-2 bg-neutral-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></span>
                <span className="w-2 h-2 bg-neutral-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></span>
              </div>
            </div>
          </div>
        )}
        
        <div ref={messagesEndRef} />
      </div>

      {/* Quick Actions */}
      <div className="relative px-4 lg:px-6 py-2 bg-white border-t border-neutral-100 z-10 shrink-0">
        <div className="flex gap-2 overflow-x-auto pb-2 pt-1 scrollbar-thin scrollbar-none">
          {quickActions.map((action, idx) => (
            <button
              key={idx}
              onClick={() => handleSend(action.query)}
              disabled={isLoading}
              className="group flex-shrink-0 px-3 py-1.5 bg-neutral-50 hover:bg-white text-neutral-600 text-xs font-medium rounded-lg border border-neutral-200 hover:border-primary-200 hover:text-primary-600 transition-all shadow-sm hover:shadow active:scale-95 disabled:opacity-50"
            >
              {action.label}
            </button>
          ))}
        </div>
      </div>

      {/* Input Area */}
      <div className="relative p-4 lg:p-4 bg-white z-10">
        <div className="flex items-center gap-2 max-w-4xl mx-auto">
             <button
                onClick={isListening ? stopSpeaking : toggleListening}
                className={`p-3.5 rounded-xl transition-all duration-300 shadow-sm ${
                    isListening 
                    ? 'bg-red-500 text-white animate-pulse shadow-red-500/30' 
                    : 'bg-neutral-100 text-neutral-500 hover:bg-neutral-200 hover:scale-105'
                }`}
                title="बोलकर लिखें (Speak)"
                >
                {isListening ? <FaStop className="w-5 h-5" /> : <FaMicrophone className="w-5 h-5" />}
            </button>
            
            <div className="flex-1 relative group">
                <input
                ref={inputRef}
                type="text"
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                placeholder={isListening ? "सुना जा रहा है..." : "अपना सवाल यहाँ लिखें... (Type here)"}
                className="w-full pl-5 pr-12 py-3.5 bg-neutral-50 border border-neutral-200 rounded-xl focus:bg-white focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 transition-all shadow-inner text-neutral-700 placeholder:text-neutral-400"
                disabled={isLoading}
                />
                <button
                onClick={() => handleSend()}
                disabled={!inputText.trim() || isLoading}
                className="absolute right-2 top-1/2 -translate-y-1/2 p-2 bg-primary-600 text-white rounded-lg disabled:opacity-50 disabled:bg-neutral-300 hover:bg-primary-700 hover:scale-105 transition-all shadow-md shadow-primary-600/20"
                >
                <FaPaperPlane className="w-3.5 h-3.5" />
                </button>
            </div>
        </div>
        {isListening && <p className="text-center text-xs text-red-500 mt-2 font-medium animate-pulse">सुन रहा हूँ... बोलिये</p>}
      </div>
      </div>
    </div>
  );
};

export default ChatPage;
