import { useState, useEffect } from 'react';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:3001/api';

function App() {
  const [stocks, setStocks] = useState([]);
  const [selectedStock, setSelectedStock] = useState('');
  const [signal, setSignal] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Fetch available stocks on mount
  useEffect(() => {
    console.log('Fetching stocks from:', `${API_BASE_URL}/stocks`);
    fetch(`${API_BASE_URL}/stocks`)
      .then(res => {
        console.log('Stocks response status:', res.status);
        return res.json();
      })
      .then(data => {
        console.log('Stocks loaded:', data);
        setStocks(data);
        if (data.length > 0) {
          setSelectedStock(data[0].symbol);
        }
      })
      .catch(err => {
        console.error('Error loading stocks:', err);
        setError('Failed to load stocks');
      });
  }, []);

  // Fetch signal when stock is selected
  const fetchSignal = async () => {
    if (!selectedStock) return;

    setLoading(true);
    setError(null);

    try {
      const res = await fetch(`${API_BASE_URL}/signal/${selectedStock}`);
      if (!res.ok) {
        throw new Error('Failed to fetch signal');
      }
      const data = await res.json();
      setSignal(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  // Auto-fetch on stock selection
  useEffect(() => {
    if (selectedStock) {
      fetchSignal();
    }
  }, [selectedStock]);

  // Get subtle score accent (Apple-style: no chromatic colors, only neutrals)
  const getScoreStyle = (score) => {
    // All scores use same refined neutral palette
    // Distinction comes from typography and layout, not color
    return 'text-neutral-100'; // Soft white for all scores
  };

  // Format timestamp
  const formatTimestamp = (timestamp, timezone) => {
    const date = new Date(timestamp);
    return `${date.toLocaleString()} ${timezone}`;
  };

  // Show initial loading state if no stocks loaded yet
  if (stocks.length === 0 && !error) {
    return (
      <div className="min-h-screen bg-black text-white flex items-center justify-center">
        <div className="text-center">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="w-1 h-1 bg-neutral-700 rounded-full animate-pulse"></div>
            <div className="w-1 h-1 bg-neutral-700 rounded-full animate-pulse" style={{ animationDelay: '0.2s' }}></div>
            <div className="w-1 h-1 bg-neutral-700 rounded-full animate-pulse" style={{ animationDelay: '0.4s' }}></div>
          </div>
          <p className="text-xs text-neutral-700">Loading stocks...</p>
        </div>
      </div>
    );
  }

  // Show error state
  if (error && stocks.length === 0) {
    return (
      <div className="min-h-screen bg-black text-white flex items-center justify-center p-8">
        <div className="max-w-md text-center">
          <h2 className="text-xl font-light text-neutral-300 mb-4">Connection Error</h2>
          <p className="text-sm text-neutral-500 mb-6">{error}</p>
          <p className="text-xs text-neutral-700 mb-4">
            Make sure the backend server is running on port 3001.
          </p>
          <button
            onClick={() => window.location.reload()}
            className="text-sm font-medium text-neutral-500 hover:text-neutral-300 transition-colors"
          >
            Retry
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black text-white flex items-center justify-center p-8">
      <div className="w-full max-w-6xl">
        {/* Top Controls - Minimal Weight */}
        <div className="flex items-center justify-between mb-16">
          <div className="flex items-baseline gap-4">
            <h1 className="text-lg font-medium tracking-tight text-neutral-400">
              Stock Signal
            </h1>
            <select
              value={selectedStock}
              onChange={(e) => setSelectedStock(e.target.value)}
              className="bg-neutral-900 text-white px-4 py-2 rounded-lg border border-neutral-800 focus:border-neutral-700 focus:outline-none text-sm font-medium tracking-tight appearance-none cursor-pointer hover:bg-neutral-850 transition-colors"
            >
              {stocks.map(stock => (
                <option key={stock.symbol} value={stock.symbol} className="bg-neutral-900">
                  {stock.symbol}
                </option>
              ))}
            </select>
          </div>
          <button
            onClick={fetchSignal}
            disabled={loading}
            className="text-sm font-medium text-neutral-500 hover:text-neutral-300 disabled:text-neutral-700 transition-colors"
          >
            {loading ? 'Loading' : 'Refresh'}
          </button>
        </div>

        {/* Error Message */}
        {error && (
          <div className="mb-12 p-4 bg-neutral-900 border border-neutral-800 rounded-lg">
            <p className="text-sm text-neutral-400">{error}</p>
          </div>
        )}

        {/* Main Content - Two Column Layout */}
        {signal && !loading && (
          <div className="grid grid-cols-2 gap-24">
            {/* Left Column: Score Dominates */}
            <div className="flex flex-col justify-center">
              <div className="mb-3">
                <span className="text-xs font-medium text-neutral-600 uppercase tracking-widest">
                  Market Attractiveness
                </span>
              </div>

              {/* Score - Massive, Confident */}
              <div className={`text-[180px] leading-none font-bold tracking-tighter ${getScoreStyle(signal.score)} mb-6`}>
                {signal.score}
              </div>

              <div className="text-sm text-neutral-600 font-light mb-8">
                out of 100
              </div>

              {/* Verdict - Clean, Direct */}
              <p className="text-xl font-light text-neutral-300 leading-relaxed max-w-md">
                {signal.verdict}
              </p>

              {/* Score Breakdown - Only show if available */}
              {signal.breakdown && (
                <div className="mt-12 pt-8 border-t border-neutral-900">
                  {/* Score Breakdown - Minimal */}
                  <div className="grid grid-cols-3 gap-6">
                    <div>
                      <div className="text-2xl font-semibold text-neutral-400 mb-1">
                        {signal.breakdown.momentum}
                      </div>
                      <div className="text-xs text-neutral-600 font-medium">
                        Momentum
                      </div>
                    </div>
                    <div>
                      <div className="text-2xl font-semibold text-neutral-400 mb-1">
                        {signal.breakdown.risk}
                      </div>
                      <div className="text-xs text-neutral-600 font-medium">
                        Risk
                      </div>
                    </div>
                    <div>
                      <div className="text-2xl font-semibold text-neutral-400 mb-1">
                        {signal.breakdown.marketContext}
                      </div>
                      <div className="text-xs text-neutral-600 font-medium">
                        Context
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Right Column: Supporting Details */}
            <div className="flex flex-col justify-center">
              {/* Key Factors */}
              <div className="mb-12">
                <h2 className="text-xs font-medium text-neutral-600 uppercase tracking-widest mb-6">
                  Key Factors
                </h2>
                <ul className="space-y-5">
                  {signal.explanations.map((explanation, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <span className="text-neutral-700 text-sm mt-0.5">•</span>
                      <span className="text-sm font-light text-neutral-300 leading-relaxed">
                        {explanation}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Metadata - De-emphasized */}
              <div className="space-y-3 pt-8 border-t border-neutral-900">
                <div className="text-xs text-neutral-700 font-light">
                  {formatTimestamp(signal.timestamp, signal.timezone)}
                </div>
                <div className="text-xs text-neutral-800 font-light max-w-sm leading-relaxed">
                  This is not financial advice. Signals are for informational purposes only.
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Loading State - Minimal */}
        {loading && (
          <div className="flex items-center justify-center py-32">
            <div className="flex items-center gap-3">
              <div className="w-1 h-1 bg-neutral-700 rounded-full animate-pulse"></div>
              <div className="w-1 h-1 bg-neutral-700 rounded-full animate-pulse" style={{ animationDelay: '0.2s' }}></div>
              <div className="w-1 h-1 bg-neutral-700 rounded-full animate-pulse" style={{ animationDelay: '0.4s' }}></div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
