// ═══════════════════════════════════════════════
// NexusFinance — Mock Data for Frontend Development
// ═══════════════════════════════════════════════

export const SUPPORTED_STOCKS = [
  { symbol: 'AAPL', name: 'Apple Inc.', sector: 'Technology', logo: '🍎' },
  { symbol: 'TSLA', name: 'Tesla Inc.', sector: 'Automotive', logo: '⚡' },
  { symbol: 'AMZN', name: 'Amazon.com Inc.', sector: 'E-Commerce', logo: '📦' },
  { symbol: 'NVDA', name: 'NVIDIA Corp.', sector: 'Semiconductors', logo: '🟢' },
  { symbol: 'MSFT', name: 'Microsoft Corp.', sector: 'Technology', logo: '🪟' },
  { symbol: 'RELIANCE.NS', name: 'Reliance Industries', sector: 'Conglomerate', logo: '🏭' },
  { symbol: 'INFY.NS', name: 'Infosys Ltd.', sector: 'IT Services', logo: '💻' },
  { symbol: 'TCS.NS', name: 'TCS Ltd.', sector: 'IT Services', logo: '🔷' },
  { symbol: 'HDFCBANK.NS', name: 'HDFC Bank', sector: 'Banking', logo: '🏦' },
  { symbol: 'ICICIBANK.NS', name: 'ICICI Bank', sector: 'Banking', logo: '🏛️' },
];

export const MODEL_TYPES = [
  { id: 'lstm', name: 'Vanilla LSTM', color: '#A855F7', description: 'Long Short-Term Memory network' },
  { id: 'bilstm', name: 'Bidirectional LSTM', color: '#EC4899', description: 'BiLSTM with forward & backward passes' },
  { id: 'gru', name: 'GRU', color: '#10B981', description: 'Gated Recurrent Unit' },
  { id: 'random_forest', name: 'Random Forest', color: '#F97316', description: 'Ensemble tree-based model' },
  { id: 'xgboost', name: 'XGBoost', color: '#3B82F6', description: 'Gradient boosting framework' },
  { id: 'prophet', name: 'Prophet', color: '#F59E0B', description: 'Facebook time-series forecasting' },
];

// Generate realistic-looking historical price data
function generatePriceData(basePrice, days = 365, volatility = 0.02) {
  const data = [];
  let price = basePrice;
  const now = new Date();
  for (let i = days; i >= 0; i--) {
    const date = new Date(now);
    date.setDate(date.getDate() - i);
    const change = (Math.random() - 0.48) * volatility * price;
    price = Math.max(price * 0.5, price + change);
    const open = price + (Math.random() - 0.5) * price * 0.01;
    const high = Math.max(price, open) * (1 + Math.random() * 0.015);
    const low = Math.min(price, open) * (1 - Math.random() * 0.015);
    const volume = Math.floor(20000000 + Math.random() * 80000000);
    data.push({
      date: date.toISOString().split('T')[0],
      open: +open.toFixed(2),
      high: +high.toFixed(2),
      low: +low.toFixed(2),
      close: +price.toFixed(2),
      volume,
    });
  }
  return data;
}

// Generate sparkline data (simplified)
function generateSparkline(basePrice, points = 30) {
  const data = [];
  let price = basePrice;
  for (let i = 0; i < points; i++) {
    price += (Math.random() - 0.48) * price * 0.02;
    data.push(+price.toFixed(2));
  }
  return data;
}

const stockPrices = {
  'AAPL': 198.50,
  'TSLA': 248.20,
  'AMZN': 186.40,
  'NVDA': 135.70,
  'MSFT': 425.80,
  'RELIANCE.NS': 2945.30,
  'INFY.NS': 1567.20,
  'TCS.NS': 3842.10,
  'HDFCBANK.NS': 1685.40,
  'ICICIBANK.NS': 1235.70,
};

const dayChanges = {
  'AAPL': 2.34,
  'TSLA': -3.15,
  'AMZN': 1.87,
  'NVDA': 4.52,
  'MSFT': -0.89,
  'RELIANCE.NS': 1.23,
  'INFY.NS': -1.67,
  'TCS.NS': 0.45,
  'HDFCBANK.NS': 2.10,
  'ICICIBANK.NS': -0.34,
};

export const getStockData = (symbol) => {
  const stock = SUPPORTED_STOCKS.find(s => s.symbol === symbol);
  if (!stock) return null;
  const price = stockPrices[symbol] || 100;
  const change = dayChanges[symbol] || 0;
  return {
    ...stock,
    price,
    change,
    changePercent: +((change / price) * 100).toFixed(2),
    marketCap: `$${(price * (Math.random() * 5 + 1) * 1e9 / 1e12).toFixed(2)}T`,
    volume: `${(Math.floor(Math.random() * 80 + 20))}M`,
    high52w: +(price * 1.3).toFixed(2),
    low52w: +(price * 0.7).toFixed(2),
    pe: +(Math.random() * 30 + 10).toFixed(2),
    sparkline: generateSparkline(price),
    historicalData: generatePriceData(price),
  };
};

export const getAllStocksData = () =>
  SUPPORTED_STOCKS.map(s => getStockData(s.symbol));

export const getTopGainers = () =>
  getAllStocksData()
    .filter(s => s.change > 0)
    .sort((a, b) => b.changePercent - a.changePercent)
    .slice(0, 5);

export const getTopLosers = () =>
  getAllStocksData()
    .filter(s => s.change < 0)
    .sort((a, b) => a.changePercent - b.changePercent)
    .slice(0, 5);

// Mock prediction data
export const getPredictionData = (symbol, modelType, days = 30) => {
  const stock = getStockData(symbol);
  if (!stock) return null;
  const historical = stock.historicalData.slice(-60);
  const predictions = [];
  let lastPrice = historical[historical.length - 1].close;

  for (let i = 1; i <= days; i++) {
    const date = new Date();
    date.setDate(date.getDate() + i);
    const change = (Math.random() - 0.47) * lastPrice * 0.02;
    lastPrice += change;
    predictions.push({
      date: date.toISOString().split('T')[0],
      predicted: +lastPrice.toFixed(2),
      upper: +(lastPrice * 1.03).toFixed(2),
      lower: +(lastPrice * 0.97).toFixed(2),
    });
  }

  return { historical, predictions, model: modelType };
};

// Mock model performance metrics
export const getModelPerformance = (symbol) => {
  return MODEL_TYPES.map(model => ({
    ...model,
    rmse: +(Math.random() * 5 + 1).toFixed(4),
    mae: +(Math.random() * 4 + 0.5).toFixed(4),
    mape: +(Math.random() * 3 + 0.5).toFixed(4),
    r2: +(0.85 + Math.random() * 0.14).toFixed(4),
    trainingTime: `${(Math.random() * 120 + 10).toFixed(0)}s`,
    lastTrained: new Date(Date.now() - Math.random() * 7 * 24 * 60 * 60 * 1000).toISOString(),
  }));
};

// Mock portfolio data
export const getPortfolioData = () => ({
  totalValue: 127843.56,
  dayChange: 1234.78,
  dayChangePercent: 0.97,
  weekChange: -2341.20,
  weekChangePercent: -1.83,
  allocation: [
    { symbol: 'AAPL', weight: 25, value: 31960.89 },
    { symbol: 'NVDA', weight: 20, value: 25568.71 },
    { symbol: 'MSFT', weight: 18, value: 23011.84 },
    { symbol: 'TSLA', weight: 15, value: 19176.53 },
    { symbol: 'AMZN', weight: 12, value: 15341.23 },
    { symbol: 'RELIANCE.NS', weight: 10, value: 12784.36 },
  ],
  history: generatePriceData(120000, 90, 0.005).map(d => ({
    date: d.date,
    value: +d.close.toFixed(2),
  })),
});

// Mock sector performance
export const getSectorPerformance = () => [
  { sector: 'Technology', change: 2.4, volume: '4.2B', color: '#A855F7' },
  { sector: 'Semiconductors', change: 3.8, volume: '2.8B', color: '#10B981' },
  { sector: 'E-Commerce', change: 1.2, volume: '1.9B', color: '#3B82F6' },
  { sector: 'Automotive', change: -1.5, volume: '3.1B', color: '#F97316' },
  { sector: 'Banking', change: 0.8, volume: '5.6B', color: '#EC4899' },
  { sector: 'IT Services', change: -0.6, volume: '1.2B', color: '#F59E0B' },
  { sector: 'Conglomerate', change: 1.9, volume: '2.4B', color: '#6366F1' },
  { sector: 'Healthcare', change: -0.3, volume: '1.8B', color: '#14B8A6' },
];
