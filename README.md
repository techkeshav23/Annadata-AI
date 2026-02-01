# 🌾 किसान सहायक (Kisan Sahayak)

A **Multilingual Voice-Enabled Agricultural Chatbot** built with the MERN stack to assist Indian farmers with real-time weather updates and market prices.

## 🎯 Features

- **Voice-First Interface**: Speak in Hindi or other regional languages
- **Weather Updates**: Real-time weather data with spray advisories
- **Market Prices**: Live mandi prices for various crops
- **Multilingual Support**: Hindi, English, Punjabi, Marathi, and more
- **Guided Onboarding**: Step-by-step profile setup
- **Mobile Responsive**: Works on all devices

## 🛠️ Tech Stack

- **Frontend**: React + Vite
- **Backend**: Node.js + Express
- **Database**: MongoDB
- **Voice**: Web Speech API (STT & TTS)
- **APIs**: 
  - Indian Weather API
  - OpenWeatherMap (backup)
  - Data.gov.in Mandi Prices

## 📁 Project Structure

```
Annadata AI/
├── client/                 # React Frontend
│   ├── src/
│   │   ├── components/     # React Components
│   │   ├── hooks/          # Custom Hooks (useSpeech)
│   │   ├── services/       # API Services
│   │   ├── App.jsx
│   │   └── index.css
│   ├── package.json
│   └── vite.config.js
│
└── server/                 # Node.js Backend
    ├── controllers/        # Route Controllers
    ├── models/             # MongoDB Models
    ├── routes/             # API Routes
    ├── services/           # Business Logic
    ├── server.js
    ├── package.json
    └── .env
```

## 🚀 Getting Started

### Prerequisites

- Node.js v18+
- MongoDB (local or Atlas)
- Chrome/Edge browser (for Web Speech API)

### Installation

1. **Clone the repository**
   ```bash
   cd "Annadata AI"
   ```

2. **Setup Backend**
   ```bash
   cd server
   npm install
   ```

3. **Setup Frontend**
   ```bash
   cd ../client
   npm install
   ```

4. **Configure Environment**
   
   The `.env` file in the server directory is pre-configured with API keys.
   Update `MONGODB_URI` if using MongoDB Atlas.

### Running the Application

1. **Start MongoDB** (if using local)
   ```bash
   mongod
   ```

2. **Start Backend Server**
   ```bash
   cd server
   npm run dev
   ```
   Server runs on http://localhost:5000

3. **Start Frontend** (in new terminal)
   ```bash
   cd client
   npm run dev
   ```
   App runs on http://localhost:3000

## 📱 User Flow

### Onboarding (First Time)
1. **Language Selection** - Choose preferred language
2. **Location** - Enter State → District/Village
3. **Field Details** - Size in acres/hectares
4. **Soil Type** - Black, Red, Alluvial, Sandy
5. **Season** - Kharif / Rabi / Zaid

### Using the Chatbot
- **Voice Input**: Click the microphone and speak
- **Text Input**: Type your question
- **Quick Actions**: Use preset buttons for common queries

### Sample Queries
| Hindi | English | Intent |
|-------|---------|--------|
| आज मौसम कैसा है? | How is the weather today? | Weather |
| क्या आज छिड़काव करें? | Should I spray today? | Spray Advice |
| गेहूं का भाव क्या है? | What is wheat price? | Market Price |
| प्याज का रेट बताओ | Tell me onion rate | Market Price |

## 🔌 API Endpoints

### Chat
- `POST /api/chat` - Process chat message
- `GET /api/chat/session` - Get/create session
- `PUT /api/chat/profile/:sessionId` - Update profile
- `GET /api/chat/history/:sessionId` - Get conversation history

### Weather
- `GET /api/weather` - Get weather data
- `GET /api/weather/spray-advice` - Get spray recommendation

### Market
- `GET /api/market` - Get market prices
- `GET /api/market/commodities` - Get available commodities

## 🎤 Voice Commands (Hindi Examples)

- "आज बारिश होगी क्या?" - Check rain forecast
- "क्या आज दवाई छिड़काव कर सकते हैं?" - Spray advice
- "सरसों का भाव बताओ" - Mustard price
- "मदद" - Get help

## 🌐 Supported Languages

| Language | Code | Voice Support |
|----------|------|---------------|
| Hindi | hi-IN | ✅ |
| English | en-IN | ✅ |
| Punjabi | pa-IN | ✅ |
| Marathi | mr-IN | ✅ |
| Gujarati | gu-IN | ✅ |
| Tamil | ta-IN | ✅ |
| Telugu | te-IN | ✅ |
| Kannada | kn-IN | ✅ |
| Bengali | bn-IN | ✅ |

## 🔐 API Keys (Pre-configured)

- **Indian Weather API**: Configured in .env
- **OpenWeatherMap**: Backup weather source
- **Data.gov.in**: Government mandi prices

## 📝 Database Schema

### FarmerProfile
```javascript
{
  sessionId: String,
  language: String,
  location: {
    state: String,
    district: String,
    village: String
  },
  fieldSize: {
    value: Number,
    unit: String // acres, hectares, bigha
  },
  soilType: String,
  currentSeason: String,
  isOnboardingComplete: Boolean
}
```

### Conversation
```javascript
{
  sessionId: String,
  messages: [{
    role: String, // user, bot
    text: String,
    intent: String,
    timestamp: Date
  }]
}
```

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch
3. Commit your changes
4. Push to the branch
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License.

---

**Built with ❤️ for Indian Farmers**
