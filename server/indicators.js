/**
 * Calculate RSI (Relative Strength Index)
 * @param {Array} closes - Array of closing prices
 * @param {number} period - RSI period (default 14)
 * @returns {number} RSI value
 */
export function calculateRSI(closes, period = 14) {
  if (closes.length < period + 1) {
    throw new Error('Insufficient data for RSI calculation');
  }

  let gains = 0;
  let losses = 0;

  // Calculate initial average gain/loss
  for (let i = 1; i <= period; i++) {
    const change = closes[i] - closes[i - 1];
    if (change > 0) {
      gains += change;
    } else {
      losses += Math.abs(change);
    }
  }

  let avgGain = gains / period;
  let avgLoss = losses / period;

  // Calculate RSI using smoothed averages
  for (let i = period + 1; i < closes.length; i++) {
    const change = closes[i] - closes[i - 1];
    const gain = change > 0 ? change : 0;
    const loss = change < 0 ? Math.abs(change) : 0;

    avgGain = (avgGain * (period - 1) + gain) / period;
    avgLoss = (avgLoss * (period - 1) + loss) / period;
  }

  if (avgLoss === 0) return 100;

  const rs = avgGain / avgLoss;
  const rsi = 100 - (100 / (1 + rs));

  return rsi;
}

/**
 * Calculate Simple Moving Average
 * @param {Array} values - Array of values
 * @param {number} period - Moving average period
 * @returns {number} SMA value
 */
export function calculateSMA(values, period) {
  if (values.length < period) {
    throw new Error('Insufficient data for SMA calculation');
  }

  const slice = values.slice(-period);
  const sum = slice.reduce((acc, val) => acc + val, 0);
  return sum / period;
}

/**
 * Calculate rolling standard deviation of daily returns
 * @param {Array} closes - Array of closing prices
 * @param {number} period - Period for calculation (default 14)
 * @returns {number} Standard deviation
 */
export function calculateVolatility(closes, period = 14) {
  if (closes.length < period + 1) {
    throw new Error('Insufficient data for volatility calculation');
  }

  // Calculate daily returns
  const returns = [];
  for (let i = closes.length - period; i < closes.length; i++) {
    const dailyReturn = (closes[i] - closes[i - 1]) / closes[i - 1];
    returns.push(dailyReturn);
  }

  // Calculate standard deviation
  const mean = returns.reduce((acc, val) => acc + val, 0) / returns.length;
  const squaredDiffs = returns.map(ret => Math.pow(ret - mean, 2));
  const variance = squaredDiffs.reduce((acc, val) => acc + val, 0) / returns.length;
  const stdDev = Math.sqrt(variance);

  return stdDev;
}

/**
 * Calculate average volume
 * @param {Array} volumes - Array of volume values
 * @param {number} period - Period for average
 * @returns {number} Average volume
 */
export function calculateAverageVolume(volumes, period = 20) {
  if (volumes.length < period) {
    throw new Error('Insufficient data for average volume calculation');
  }

  const slice = volumes.slice(-period);
  const sum = slice.reduce((acc, val) => acc + val, 0);
  return sum / period;
}

/**
 * Get historical volatility percentiles for the stock
 * Used to categorize current volatility level
 * @param {Array} closes - Array of closing prices
 * @param {number} currentVolatility - Current volatility value
 * @returns {string} Percentile category
 */
export function getVolatilityPercentile(closes, currentVolatility) {
  // Calculate rolling 14-day volatilities for the past 60 days
  const volatilities = [];
  for (let i = 30; i < closes.length - 14; i++) {
    const slice = closes.slice(i, i + 14 + 1);
    const vol = calculateVolatility(slice, 14);
    volatilities.push(vol);
  }

  volatilities.sort((a, b) => a - b);
  const position = volatilities.filter(v => v <= currentVolatility).length / volatilities.length;

  if (position <= 0.25) return 'lowest';
  if (position <= 0.50) return '25-50';
  if (position <= 0.75) return '50-75';
  return 'highest';
}
