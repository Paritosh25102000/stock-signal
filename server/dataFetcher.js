import yahooFinance from 'yahoo-finance2';

// Suppress Yahoo Finance notices
yahooFinance.suppressNotices(['ripHistorical', 'yahooSurvey']);

/**
 * Fetch market data for a given stock symbol
 * Returns historical data needed for indicator calculations
 */
export async function fetchMarketData(symbol) {
  // Fetch 90 days of historical data using chart() API
  const endDate = new Date();
  const startDate = new Date();
  startDate.setDate(startDate.getDate() - 90);

  const result = await yahooFinance.chart(symbol, {
    period1: startDate,
    period2: endDate,
    interval: '1d'
  });

  const historicalData = result.quotes;

  if (!historicalData || historicalData.length < 50) {
    throw new Error('Insufficient historical data');
  }

  // Get current quote for volume
  const quote = await yahooFinance.quote(symbol);

  return {
    historical: historicalData,
    currentVolume: quote.regularMarketVolume || historicalData[historicalData.length - 1].volume
  };
}
