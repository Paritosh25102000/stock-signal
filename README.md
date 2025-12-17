# Stock Signal - Apple-Inspired Market Analysis

[![React](https://img.shields.io/badge/React-18.2-61DAFB?logo=react&logoColor=white)](https://react.dev/)
[![Node.js](https://img.shields.io/badge/Node.js-18+-339933?logo=node.js&logoColor=white)](https://nodejs.org/)
[![Express](https://img.shields.io/badge/Express-4.18-000000?logo=express&logoColor=white)](https://expressjs.com/)
[![TailwindCSS](https://img.shields.io/badge/Tailwind-3.4-06B6D4?logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![License](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

> A premium, Apple-inspired web application for real-time stock market analysis with a sophisticated black/grey/white aesthetic.

[🚀 Live Demo](#) | [📖 Full Documentation](README.md) | [🎨 Design System](DESIGN.md)

---

## 🌟 Overview

**Stock Signal** is a minimalist, data-driven stock analysis tool that delivers instant market attractiveness scores (0-100) based on technical indicators. Designed with Apple's visual philosophy in mind, it prioritizes clarity, precision, and confidence through restraint.

### ✨ Key Features

- **🎯 Instant Scoring** - Real-time market attractiveness analysis (0-100 scale)
- **🎨 Apple-Inspired Design** - Premium black/grey/white aesthetic with SF Pro typography
- **📊 Technical Indicators** - RSI, Moving Averages (7/21/50), Volatility, Volume analysis
- **⚡ No-Scroll Interface** - Everything visible at once on standard screens
- **🔄 Live Data** - Yahoo Finance API integration with 10-minute caching
- **📱 Responsive** - Optimized for desktop and laptop displays

---

## 🖼️ Screenshots

<!-- Add your screenshots here after running the app -->

### Main Interface
![Main Interface](media/screenshot-main.png)
*Pure black background with massive 180px score display*

### Score Analysis
![Score Breakdown](media/screenshot-example.png)
*Detailed breakdown showing momentum, risk, and market context*

---

## 🛠️ Tech Stack

### Frontend
- **React 18** - Modern UI library
- **Vite** - Lightning-fast build tool
- **TailwindCSS** - Utility-first styling

### Backend
- **Node.js + Express** - RESTful API server
- **yahoo-finance2** - Real-time market data
- **node-cache** - In-memory data caching

### Design
- **SF Pro Display/Text** - Apple's system font stack
- **Custom neutral palette** - Black (#000), greys, white only
- **No chromatic colors** - Pure monochromatic design

---

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ and npm

### Installation

```bash
# Clone the repository
git clone https://github.com/Paritosh25102000/stock-signal.git
cd stock-signal

# Install dependencies
npm install

# Start both backend and frontend
npm run dev
```

**That's it!** Open `http://localhost:3000` to see the app.

---

## 📊 How It Works

### Scoring Algorithm

The Market Attractiveness Score (0-100) is calculated using three components:

1. **Momentum Score (0-50 points)**
   - RSI (14-period): Rewards oversold conditions
   - Moving Averages: Price position vs 7/21/50-day MAs

2. **Risk Score (0-30 points)**
   - Volatility: 14-day rolling standard deviation
   - RSI Risk: Penalizes extreme values

3. **Market Context (0-20 points)**
   - Volume: Current vs 20-day average

**Final Score = Momentum + Risk + Context**

### Verdict Generation

- **80-100**: Strong short-term momentum with manageable risk
- **60-79**: Positive signal, but some risk factors present
- **40-59**: Mixed signals, low conviction setup
- **20-39**: Weak momentum with elevated risk
- **0-19**: Poor short-term setup

---

## 🎨 Design Philosophy

Inspired by Apple's macOS system panels and product pages:

- **Confidence through restraint** - Large score, minimal decoration
- **Darkness as luxury** - Pure black (#000) creates premium feel
- **Typography over color** - Hierarchy built through weight and size
- **Whitespace as feature** - Generous spacing creates rhythm
- **Precision alignment** - Every element on invisible grid

See [DESIGN.md](DESIGN.md) for complete design system documentation.

---

## 📁 Project Structure

```
stock-signal/
├── server/               # Backend API
│   ├── index.js         # Express server
│   ├── dataFetcher.js   # Yahoo Finance integration
│   ├── indicators.js    # Technical calculations
│   └── signalEngine.js  # Scoring logic
├── src/                 # Frontend
│   ├── App.jsx          # Main React component
│   ├── main.jsx         # Entry point
│   └── index.css        # TailwindCSS + custom styles
├── media/               # Screenshots and assets
├── DESIGN.md            # Complete design system
├── TROUBLESHOOTING.md   # Common issues and solutions
└── README.md            # Full documentation
```

---

## 🔧 Configuration

### Available Stocks
15 popular stocks pre-configured (AAPL, MSFT, GOOGL, AMZN, TSLA, META, NVDA, etc.)

Edit `server/index.js` to add more stocks.

### Cache Duration
Default: 10 minutes. Change in `server/index.js`:
```javascript
const cache = new NodeCache({ stdTTL: 600 });
```

### Design Customization
See [DESIGN_QUICKREF.md](DESIGN_QUICKREF.md) for quick tweaks:
- Adjust score size
- Modify spacing
- Fine-tune typography

---

## 📖 Documentation

- **[README.md](README.md)** - Complete technical documentation
- **[QUICKSTART.md](QUICKSTART.md)** - 3-step setup guide
- **[DESIGN.md](DESIGN.md)** - Full design system
- **[TROUBLESHOOTING.md](TROUBLESHOOTING.md)** - Common issues
- **[DESIGN_QUICKREF.md](DESIGN_QUICKREF.md)** - Quick reference

---

## ⚠️ Disclaimer

**This is not financial advice.** Signals are for informational and educational purposes only. Always do your own research before making investment decisions.

---

## 🤝 Contributing

Contributions welcome! Please read the existing code structure and maintain the Apple-inspired design philosophy.

---

## 📝 License

MIT License - Feel free to use for personal or commercial projects.

---

## 👨‍💻 Author

**Paritosh Raikar**

- GitHub: [@Paritosh25102000](https://github.com/Paritosh25102000)
- Portfolio: [Your Portfolio URL]

---

## 🙏 Acknowledgments

- Market data provided by [Yahoo Finance](https://finance.yahoo.com)
- Design inspired by Apple's macOS and product pages
- Built with modern web technologies

---

<div align="center">

**[⬆ Back to Top](#stock-signal---apple-inspired-market-analysis)**

Made with ❤️ using React, Node.js, and TailwindCSS

</div>
