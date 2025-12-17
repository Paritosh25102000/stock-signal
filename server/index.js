import express from 'express';
import cors from 'cors';
import NodeCache from 'node-cache';
import { calculateSignal } from './signalEngine.js';
import { fetchMarketData } from './dataFetcher.js';

const app = express();
const cache = new NodeCache({ stdTTL: 600 }); // 10 minute cache

app.use(cors());
app.use(express.json());

// Predefined stock list
const AVAILABLE_STOCKS = [
  { symbol: 'AAPL', name: 'Apple Inc.' },
  { symbol: 'MSFT', name: 'Microsoft Corporation' },
  { symbol: 'GOOGL', name: 'Alphabet Inc.' },
  { symbol: 'AMZN', name: 'Amazon.com Inc.' },
  { symbol: 'TSLA', name: 'Tesla Inc.' },
  { symbol: 'META', name: 'Meta Platforms Inc.' },
  { symbol: 'NVDA', name: 'NVIDIA Corporation' },
  { symbol: 'JPM', name: 'JPMorgan Chase & Co.' },
  { symbol: 'V', name: 'Visa Inc.' },
  { symbol: 'WMT', name: 'Walmart Inc.' },
  { symbol: 'DIS', name: 'The Walt Disney Company' },
  { symbol: 'NFLX', name: 'Netflix Inc.' },
  { symbol: 'BA', name: 'Boeing Company' },
  { symbol: 'INTC', name: 'Intel Corporation' },
  { symbol: 'AMD', name: 'Advanced Micro Devices Inc.' }
];

// Get available stocks
app.get('/api/stocks', (req, res) => {
  res.json(AVAILABLE_STOCKS);
});

// Get signal for a specific stock
app.get('/api/signal/:symbol', async (req, res) => {
  try {
    const { symbol } = req.params;

    // Validate symbol
    if (!AVAILABLE_STOCKS.find(s => s.symbol === symbol)) {
      return res.status(400).json({ error: 'Invalid stock symbol' });
    }

    // Check cache
    const cacheKey = `signal_${symbol}`;
    const cached = cache.get(cacheKey);
    if (cached) {
      return res.json(cached);
    }

    // Fetch market data
    const marketData = await fetchMarketData(symbol);

    // Calculate signal
    const signal = calculateSignal(marketData);

    // Build response
    const response = {
      symbol,
      name: AVAILABLE_STOCKS.find(s => s.symbol === symbol).name,
      score: signal.score,
      verdict: signal.verdict,
      explanations: signal.explanations,
      timestamp: new Date().toISOString(),
      timezone: Intl.DateTimeFormat().resolvedOptions().timeZone
    };

    // Cache result
    cache.set(cacheKey, response);

    res.json(response);
  } catch (error) {
    console.error('Error calculating signal:', error);
    res.status(500).json({
      error: 'Failed to calculate signal',
      message: error.message
    });
  }
});

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
