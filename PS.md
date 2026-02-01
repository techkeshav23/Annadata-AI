Problem Statement

Small and marginal farmers in India lack access to a simple, reliable, and multilingual digital advisory system that can provide real-time, location-specific agricultural guidance through voice-based interaction. Due to language barriers, low literacy, and limited technical exposure, farmers are unable to effectively use existing agri-tech platforms, resulting in poor crop planning, incorrect fertilizer usage, unpreparedness for weather conditions, and lack of awareness about current market prices after harvest.

The proposed solution is a multilingual, voice-enabled chatbot built using the MERN stack, integrated with external APIs (not custom ML models), that interacts with farmers in a conversational manner to collect basic farm details and provide actionable, real-time responses related to weather conditions, seasonal advisories, and market prices.

User Input (Voice-based)

The farmer interacts with the system only through voice input, in their preferred language (e.g., Hindi).

Example voice inputs:

“Meri zameen 2 acre hai”

“Mitti black soil hai”

“Abhi rabi season chal raha hai”

“Aaj barish hogi ya nahi?”

“Fasal kat chuki hai, aaj is zile me gehu ka rate kya hai?”

The voice input is converted into text using a Speech-to-Text API and processed by the chatbot backend.

Chatbot Interaction Flow (What the chatbot asks)

The chatbot follows a guided conversational flow, asking one question at a time to avoid confusion:

Preferred language selection

Location (State → District → Mandal/Village)

Field size (in acres/hectares)

Soil type (basic options: black, red, alluvial, sandy, etc.)

Current season (Kharif / Rabi / Zaid)

Current intent:

Weather information

Seasonal guidance

Market price after harvest

The chatbot stores these responses temporarily to generate contextual replies.

System Processing (Backend Logic)

The backend (Node.js + Express) processes farmer inputs.

Based on the intent:

Weather-related queries trigger calls to a Weather API

Market price queries trigger calls to a government or public market price API

The chatbot logic matches farmer inputs with API responses and formats them into simple, farmer-friendly language.

Final Output (Voice + Text)

The chatbot responds in:

Simple text (on screen)

Voice output (Text-to-Speech) in the farmer’s selected language

Example outputs:

“Aaj aapke ilaake me barish hone ki sambhavna hai, isliye aaj spray na karein.”

“Is zile me aaj gehu ka bhav ₹2200 prati quintal chal raha hai.”

Technologies Used
Core Stack (No ML Models)

Frontend: React (chat interface, voice controls, multilingual UI)

Backend: Node.js + Express (chatbot logic, API handling)

Database: MongoDB (user sessions, location preferences)

APIs Used
1. Speech-to-Text API

Browser Web Speech API (Hindi and regional language support)

2. Text-to-Speech API

Browser Speech Synthesis API (voice responses)

3. Weather API

OpenWeatherMap API or similar (location-based weather & rain prediction)

4. Market Price API

Government-supported mandi price APIs
(e.g., Agmarknet or mock API for prototype)

Expected Outcome

The system enables farmers to ask questions naturally using voice, receive clear, real-time agricultural information, and make informed decisions regarding weather preparedness and crop selling, without requiring technical knowledge or literacy.

API Keys & Links (as mentioned in document)

Local Indian Weather API

API Key: sk-live-qiqGhZOmdDgwLMKP5fuB1GfVRoowmtpHFTZd188U

Website: https://indianapi.in/weather-api

Free tier available

Market Price API

API Key: 579b464db66ec23bdd000001b18f48af19f449f75ecf981d0fe3271b

Website: data.gov.in

OpenWeather API

API Key: 3d1f370a6a3c255be968d341f2a35aa4

Diagram Title (Page 3)

“Multilingual Farmer Chatbot – Overall Workflow”

Flow includes:

Language Selection

Field size, soil type, season, location

MERN Chatbot Backend (Node.js + Express)

Voice-to-Text (Speech Recognition)

Weather API (Fetch Weather Data)

Market Price API (Fetch Crop Prices)

Voice + Text Output (Speak & Display Response)