import {
  calculateRSI,
  calculateSMA,
  calculateVolatility,
  calculateAverageVolume,
  getVolatilityPercentile
} from './indicators.js';

/**
 * Clamp a value between min and max
 */
function clamp(value, min, max) {
  return Math.max(min, Math.min(max, value));
}

/**
 * Linear interpolation between two points
 */
function lerp(x, x1, y1, x2, y2) {
  return y1 + ((x - x1) * (y2 - y1)) / (x2 - x1);
}

/**
 * Calculate RSI component of momentum score (0-30 points)
 */
function calculateRSIScore(rsi) {
  if (rsi < 30) return 30;
  if (rsi >= 30 && rsi < 45) return lerp(rsi, 30, 25, 45, 15);
  if (rsi >= 45 && rsi <= 55) return 10;
  if (rsi > 55 && rsi <= 70) return lerp(rsi, 55, 15, 70, 25);
  if (rsi > 70) return 10;
  return 10;
}

/**
 * Calculate Moving Average component of momentum score (0-20 points)
 */
function calculateMAScore(currentPrice, ma7, ma21, ma50) {
  let aboveCount = 0;
  if (currentPrice > ma7) aboveCount++;
  if (currentPrice > ma21) aboveCount++;
  if (currentPrice > ma50) aboveCount++;

  if (aboveCount === 3) return 20;
  if (aboveCount === 2) return 14;
  if (aboveCount === 1) return 7;
  return 0;
}

/**
 * Calculate Momentum Score (0-50 points)
 */
function calculateMomentumScore(rsi, currentPrice, ma7, ma21, ma50) {
  const rsiScore = calculateRSIScore(rsi);
  const maScore = calculateMAScore(currentPrice, ma7, ma21, ma50);
  return clamp(rsiScore + maScore, 0, 50);
}

/**
 * Calculate Volatility component of risk score (0-20 points)
 */
function calculateVolatilityScore(volatilityPercentile) {
  if (volatilityPercentile === 'lowest') return 20;
  if (volatilityPercentile === '25-50') return 14;
  if (volatilityPercentile === '50-75') return 7;
  return 0; // highest
}

/**
 * Calculate RSI Risk Adjustment (0-10 points)
 */
function calculateRSIRiskScore(rsi) {
  if (rsi > 70 || rsi < 25) return 0;
  if ((rsi >= 25 && rsi < 35) || (rsi >= 65 && rsi <= 70)) return 5;
  if (rsi >= 35 && rsi < 65) return 10;
  return 0;
}

/**
 * Calculate Risk Score (0-30 points)
 */
function calculateRiskScore(rsi, volatilityPercentile) {
  const volatilityScore = calculateVolatilityScore(volatilityPercentile);
  const rsiRiskScore = calculateRSIRiskScore(rsi);
  return clamp(volatilityScore + rsiRiskScore, 0, 30);
}

/**
 * Calculate Volume Signal score (0-20 points)
 */
function calculateVolumeScore(currentVolume, avgVolume) {
  const ratio = currentVolume / avgVolume;

  if (ratio >= 1.5) return 20;
  if (ratio >= 1.2 && ratio < 1.5) return 14;
  if (ratio >= 0.8 && ratio < 1.2) return 10;
  return 5;
}

/**
 * Calculate Market Context Score (0-20 points)
 */
function calculateMarketContextScore(currentVolume, avgVolume) {
  return clamp(calculateVolumeScore(currentVolume, avgVolume), 0, 20);
}

/**
 * Generate verdict based on final score
 */
function generateVerdict(score) {
  if (score >= 80) return "Strong short-term momentum with manageable risk";
  if (score >= 60) return "Positive signal, but some risk factors present";
  if (score >= 40) return "Mixed signals, low conviction setup";
  if (score >= 20) return "Weak momentum with elevated risk";
  return "Poor short-term setup";
}

/**
 * Generate exactly 3 explanation bullets
 */
function generateExplanations(indicators, scores) {
  const explanations = [];

  // 1. Momentum driver
  const { rsi, currentPrice, ma7, ma21, ma50 } = indicators;
  let aboveCount = 0;
  if (currentPrice > ma7) aboveCount++;
  if (currentPrice > ma21) aboveCount++;
  if (currentPrice > ma50) aboveCount++;

  if (aboveCount === 3) {
    explanations.push("Price trading above all 3 key moving averages (7, 21, 50-day)");
  } else if (aboveCount === 2) {
    explanations.push("Price trading above 2 of 3 key moving averages");
  } else if (aboveCount === 1) {
    explanations.push("Price trading above 1 of 3 key moving averages");
  } else {
    explanations.push("Price trading below all key moving averages");
  }

  // 2. Risk driver (volatility + RSI risk)
  const volPercentile = indicators.volatilityPercentile;
  let volDescription = '';
  if (volPercentile === 'lowest') {
    volDescription = 'Low volatility compared to recent history';
  } else if (volPercentile === '25-50') {
    volDescription = 'Moderate volatility compared to recent history';
  } else if (volPercentile === '50-75') {
    volDescription = 'Elevated volatility compared to recent history';
  } else {
    volDescription = 'High volatility compared to recent history';
  }

  if (rsi > 70) {
    explanations.push(`${volDescription}; RSI overbought at ${rsi.toFixed(1)}`);
  } else if (rsi < 25) {
    explanations.push(`${volDescription}; RSI extremely oversold at ${rsi.toFixed(1)}`);
  } else if (rsi < 35) {
    explanations.push(`${volDescription}; RSI oversold at ${rsi.toFixed(1)}`);
  } else if (rsi > 65) {
    explanations.push(`${volDescription}; RSI elevated at ${rsi.toFixed(1)}`);
  } else {
    explanations.push(`${volDescription}; RSI neutral at ${rsi.toFixed(1)}`);
  }

  // 3. Volume driver
  const volumeRatio = indicators.volumeRatio;
  if (volumeRatio >= 1.5) {
    explanations.push(`Strong volume at ${volumeRatio.toFixed(1)}x the 20-day average`);
  } else if (volumeRatio >= 1.2) {
    explanations.push(`Above-average volume at ${volumeRatio.toFixed(1)}x the 20-day average`);
  } else if (volumeRatio >= 0.8) {
    explanations.push(`Volume near 20-day average at ${volumeRatio.toFixed(1)}x`);
  } else {
    explanations.push(`Below-average volume at ${volumeRatio.toFixed(1)}x the 20-day average`);
  }

  return explanations;
}

/**
 * Main signal calculation engine
 * Follows the exact scoring specification
 */
export function calculateSignal(marketData) {
  const { historical, currentVolume } = marketData;

  // Extract closes and volumes
  const closes = historical.map(d => d.close);
  const volumes = historical.map(d => d.volume);

  // Calculate indicators
  const currentPrice = closes[closes.length - 1];
  const rsi = calculateRSI(closes, 14);
  const ma7 = calculateSMA(closes, 7);
  const ma21 = calculateSMA(closes, 21);
  const ma50 = calculateSMA(closes, 50);
  const volatility = calculateVolatility(closes, 14);
  const volatilityPercentile = getVolatilityPercentile(closes, volatility);
  const avgVolume = calculateAverageVolume(volumes, 20);
  const volumeRatio = currentVolume / avgVolume;

  // Calculate component scores
  const momentumScore = calculateMomentumScore(rsi, currentPrice, ma7, ma21, ma50);
  const riskScore = calculateRiskScore(rsi, volatilityPercentile);
  const marketContextScore = calculateMarketContextScore(currentVolume, avgVolume);

  // Calculate final score
  const finalScore = clamp(
    Math.round(momentumScore + riskScore + marketContextScore),
    0,
    100
  );

  // Generate verdict and explanations
  const verdict = generateVerdict(finalScore);
  const indicators = {
    rsi,
    currentPrice,
    ma7,
    ma21,
    ma50,
    volatility,
    volatilityPercentile,
    volumeRatio
  };
  const scores = {
    momentum: momentumScore,
    risk: riskScore,
    marketContext: marketContextScore
  };
  const explanations = generateExplanations(indicators, scores);

  return {
    score: finalScore,
    verdict,
    explanations,
    breakdown: {
      momentum: Math.round(momentumScore),
      risk: Math.round(riskScore),
      marketContext: Math.round(marketContextScore)
    },
    indicators: {
      rsi: rsi.toFixed(2),
      ma7: ma7.toFixed(2),
      ma21: ma21.toFixed(2),
      ma50: ma50.toFixed(2),
      volatility: (volatility * 100).toFixed(2) + '%',
      volumeRatio: volumeRatio.toFixed(2)
    }
  };
}
