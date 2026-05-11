# Real-Time Stock Predictor App 📈

A modern web application that shows real-time stock prices and uses AI predictions to suggest the best stocks to buy based on current data and future price predictions.

## Features

### 📊 Dashboard
- Real-time stock price display
- Live market overview with 30-second auto-refresh
- Quick access to individual stock details

### 🔮 Price Predictions
- 7-day price predictions for each stock
- Confidence scores for accuracy assessment
- Visual trend indicators (up/down predictions)

### 🎯 Smart Recommendations
- AI-powered buy suggestions
- Expected ROI calculations
- Risk assessment for each recommendation
- Sorted by profitability potential

### 📱 Responsive Design
- Mobile-friendly interface
- Works on desktop, tablet, and phones
- Modern gradient UI with smooth animations

## Tech Stack

**Frontend:**
- React 18 with Vite
- React Router for navigation
- Modern CSS with gradients and animations
- Responsive grid layouts

**Backend:**
- Node.js + Express.js
- RESTful API design
- CORS enabled for frontend communication
- Security headers with Helmet

## Installation & Setup

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Backend Setup

```bash
cd backend
npm install
npm run dev
```

Server will run on `http://localhost:5000`

### Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

App will open on `http://localhost:5173`

## API Endpoints

### Stocks
- `GET /api/stocks` - Get all stocks with current prices
- `GET /api/stocks/:symbol` - Get specific stock details
- `GET /api/stocks/:symbol/predict` - Get 7-day price predictions

### Recommendations
- `GET /api/recommendations` - Get AI-powered buy recommendations

## Project Structure

```
stock-predictor-app/
├── backend/
│   ├── server.js
│   ├── package.json
│   └── .gitignore
├── frontend/
│   ├── src/
│   │   ├── App.jsx
│   │   ├── App.css
│   │   ├── pages/
│   │   │   ├── Dashboard.jsx
│   │   │   ├── StockDetail.jsx
│   │   │   └── Recommendations.jsx
│   │   └── index.css
│   ├── index.html
│   ├── vite.config.js
│   ├── package.json
│   └── .gitignore
└── README.md
```
