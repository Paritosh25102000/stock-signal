# Today's Stock Signal

A lightweight web application that provides real-time market attractiveness scoring for stocks based on momentum, risk, and market context indicators.

**⚠️ Disclaimer: This is not financial advice. Signals are for informational purposes only.**

---

## Features

- **Market Attractiveness Score (0-100)** - Instant scoring based on technical indicators
- **Apple-Inspired Design** - Premium black/grey/white aesthetic with refined typography
- **Clear Explanations** - Exactly 3 bullet points explaining the score
- **No-Scroll Layout** - Two-column design fits entire interface in one screen
- **Real-time Data** - Fetches latest market data from Yahoo Finance
- **10-minute Cache** - Reduces API calls while keeping data reasonably fresh
- **15 Popular Stocks** - Predefined list of commonly traded stocks

---

## Tech Stack

**Backend:**
- Node.js + Express
- yahoo-finance2 (market data)
- node-cache (in-memory caching)

**Frontend:**
- React + Vite
- TailwindCSS

---

## Scoring System

The app uses a deterministic scoring system with three components:

### 1. Momentum Score (0-50 points)
- **RSI Component (0-30)**: Rewards oversold conditions and strengthening momentum
- **Moving Average Component (0-20)**: Evaluates price position relative to 7, 21, and 50-day MAs

### 2. Risk Score (0-30 points)
- **Volatility Component (0-20)**: Lower volatility = higher score
- **RSI Risk Adjustment (0-10)**: Penalizes extreme RSI values

### 3. Market Context Score (0-20 points)
- **Volume Signal (0-20)**: Evaluates current volume vs 20-day average

**Final Score = Momentum + Risk + Market Context**

---

## Installation & Setup

### Prerequisites
- Node.js 18+ and npm

### Step 1: Install Dependencies

```bash
npm install
```

### Step 2: Run the Application

Start both backend and frontend servers concurrently:

```bash
npm run dev
```

This will start:
- **Backend API** on `http://localhost:3001`
- **Frontend** on `http://localhost:3000`

### Alternative: Run Separately

**Terminal 1 - Backend:**
```bash
npm run server
```

**Terminal 2 - Frontend:**
```bash
npm run client
```

---

## Usage

1. Open `http://localhost:3000` in your browser
2. Select a stock from the dropdown
3. View the Market Attractiveness Score and explanations
4. Click "Refresh" to update the signal (data cached for 10 minutes)

---

## Project Structure

```
finance/
├── server/
│   ├── index.js           # Express server & API routes
│   ├── dataFetcher.js     # Yahoo Finance data fetching
│   ├── indicators.js      # Technical indicator calculations (RSI, MA, volatility)
│   └── signalEngine.js    # Core scoring logic
├── src/
│   ├── App.jsx            # Main React component
│   ├── main.jsx           # React entry point
│   └── index.css          # Tailwind imports
├── index.html             # HTML template
├── package.json           # Dependencies & scripts
├── vite.config.js         # Vite configuration
├── tailwind.config.js     # Tailwind configuration
└── README.md              # This file
```

---

## API Endpoints

### GET `/api/stocks`
Returns list of available stocks.

**Response:**
```json
[
  { "symbol": "AAPL", "name": "Apple Inc." },
  { "symbol": "MSFT", "name": "Microsoft Corporation" },
  ...
]
```

### GET `/api/signal/:symbol`
Returns market signal for the specified stock.

**Response:**
```json
{
  "symbol": "AAPL",
  "name": "Apple Inc.",
  "score": 67,
  "verdict": "Positive signal, but some risk factors present",
  "explanations": [
    "Price trading above 2 of 3 key moving averages",
    "Moderate volatility compared to recent history; RSI neutral at 58.3",
    "Above-average volume at 1.3x the 20-day average"
  ],
  "breakdown": {
    "momentum": 34,
    "risk": 19,
    "marketContext": 14
  },
  "indicators": {
    "rsi": "58.32",
    "ma7": "145.23",
    "ma21": "142.67",
    "ma50": "138.91",
    "volatility": "2.14%",
    "volumeRatio": "1.32"
  },
  "timestamp": "2025-12-17T10:30:00.000Z",
  "timezone": "America/New_York"
}
```

---

## Indicators Used

### Allowed Indicators (ONLY THESE)
- Price
- Volume
- RSI (14-period)
- Moving Averages (7, 21, 50-day)
- Rolling Volatility (14-day standard deviation)

### Explicitly NOT Used
- MACD
- Bollinger Bands
- News sentiment
- Fundamentals
- Machine learning models

---

## Error Handling

The application handles:
- **Invalid stock symbols** - Returns 400 error
- **Insufficient data** - Returns 500 error with message
- **API failures** - Graceful error display on frontend
- **Stale data** - 10-minute cache ensures reasonably fresh data

---

## Customization

### Change Cache Duration
Edit [server/index.js:6](server/index.js#L6):
```javascript
const cache = new NodeCache({ stdTTL: 600 }); // Change 600 (10 min) to desired seconds
```

### Add More Stocks
Edit [server/index.js:10-24](server/index.js#L10-L24) to add symbols to `AVAILABLE_STOCKS`.

### Adjust Scoring Rules
All scoring logic is in [server/signalEngine.js](server/signalEngine.js). Follow the existing mathematical formulas exactly as specified.

### Customize Design
See [DESIGN.md](DESIGN.md) for complete design system documentation including:
- Typography adjustments
- Spacing fine-tuning
- Color palette details
- Layout modifications

---

## Production Build

```bash
npm run build
npm run preview
```

For production deployment:
1. Build the frontend: `npm run build`
2. Serve the `dist/` folder with a static file server
3. Run the backend: `npm run server`
4. Configure CORS for your production domain in [server/index.js:9](server/index.js#L9)

---

## Troubleshooting

**Issue: "Failed to fetch signal"**
- Ensure backend is running on port 3001
- Check console for error messages
- Verify internet connection (Yahoo Finance API requires internet)

**Issue: "Insufficient historical data"**
- Stock may be newly listed or delisted
- Try a different stock symbol

**Issue: Port already in use**
- Change ports in [vite.config.js:6](vite.config.js#L6) (frontend) or [server/index.js:72](server/index.js#L72) (backend)

---

## License

MIT License - Feel free to use and modify for personal or commercial use.

---

## Acknowledgments

- Market data provided by Yahoo Finance
- Scoring methodology based on common technical analysis principles
- Built as an MVP for educational and informational purposes
