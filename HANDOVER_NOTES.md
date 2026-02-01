# Annadata AI - Project Handover Documentation

## 1. Project Overview
Annadata AI is a MERN stack application designed as a voice-enabled assistant for farmers. It features a bilingual interface (Hindi/English) and functional modules for Weather, Market Prices, and general Farming Queries.

## 2. Architecture
- **Client**: React (Vite), TailwindCSS, Web Speech API.
- **Server**: Node.js, Express, MongoDB.
- **Communication**: REST API with specific routes for features.
- **Proxy**: Development proxy configured in `vite.config.js` to forward `/api` requests to `localhost:5000`.

## 3. Key Features Status
- ✅ **Layout**: Updated to a "Government Professional" style (Top Bar, Horizontal Navbar, No Sidebar).
- ✅ **Chat**: Functional with Speech-to-Text and Text-to-Speech integration.
- ✅ **Security**: Helmet, Rate Limiting, and robust CORS configuration implemented.
- ✅ **Reliability**: Global Error Handling in place on the server.

## 4. Configuration for Deployment

### Server (.env)
Ensure the following variables are set in production:
```env
PORT=5000
MONGODB_URI=your_production_mongodb_connection_string
CLIENT_URL=https://your-frontend-domain.com  <-- IMPORTANT for CORS
NODE_ENV=production
```

### Client
The client automatically uses the `/api` relative path.
- If serving client & server from the same domain (e.g., Nginx reverse proxy), no change needed.
- If hosting client separately (e.g., Vercel), set:
  `VITE_API_URL=https://your-backend-domain.com/api`

## 5. Known Action Items
- **API Keys**: The `.env` file currently uses placeholder keys for Weather and Mandi APIs. These must be replaced with valid keys before going live.
- **Database**: Ensure the MongoDB cluster whitelist includes the production server IP.
