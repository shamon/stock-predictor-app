import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(helmet());
app.use(cors());
app.use(express.json());

const mockStocks = [
  { symbol: 'AAPL', name: 'Apple Inc.', price: 182.45, change: 2.5, changePercent: 1.39, volume: '52.3M' },
  { symbol: 'GOOGL', name: 'Alphabet Inc.', price: 139.82, change: -1.2, changePercent: -0.85, volume: '24.1M' },
  { symbol: 'MSFT', name: 'Microsoft Corp.', price: 417.23, change: 3.8, changePercent: 0.92, volume: '18.5M' },
  { symbol: 'TSLA', name: 'Tesla Inc.', price: 245.67, change: 5.2, changePercent: 2.17, volume: '142.8M' },
  { symbol: 'AMZN', name: 'Amazon.com Inc.', price: 178.34, change: -2.1, changePercent: -1.17, volume: '41.2M' },
  { symbol: 'NVDA', name: 'NVIDIA Corp.', price: 875.45, change: 12.5, changePercent: 1.45, volume: '35.7M' },
  { symbol: 'META', name: 'Meta Platforms Inc.', price: 502.18, change: 8.3, changePercent: 1.68, volume: '15.2M' },
  { symbol: 'NFLX', name: 'Netflix Inc.', price: 445.92, change: -3.5, changePercent: -0.78, volume: '2.8M' }
];

const generatePredictions = (symbol, currentPrice) => {
  const predictions = [];
  let price = currentPrice;
  for (let i = 1; i <= 7; i++) {
    const change = (Math.random() - 0.48) * 20;
    price = Math.max(price + change, currentPrice * 0.8);
    predictions.push({
      day: i,
      date: new Date(Date.now() + i * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      predictedPrice: Math.round(price * 100) / 100,
      confidence: 75 + Math.random() * 15
    });
  }
  return predictions;
};

const generateRecommendations = () => {
  return [
    { symbol: 'NVDA', name: 'NVIDIA Corp.', currentPrice: 875.45, predictedPrice: 912.50, expectedROI: 4.24, confidence: 82, risk: 'Medium' },
    { symbol: 'MSFT', name: 'Microsoft Corp.', currentPrice: 417.23, predictedPrice: 438.75, expectedROI: 5.16, confidence: 78, risk: 'Low' },
    { symbol: 'TSLA', name: 'Tesla Inc.', currentPrice: 245.67, predictedPrice: 268.90, expectedROI: 9.44, confidence: 71, risk: 'High' },
    { symbol: 'META', name: 'Meta Platforms Inc.', currentPrice: 502.18, predictedPrice: 535.25, expectedROI: 6.58, confidence: 73, risk: 'High' },
    { symbol: 'AAPL', name: 'Apple Inc.', currentPrice: 182.45, predictedPrice: 195.30, expectedROI: 7.04, confidence: 76, risk: 'Low' }
  ].sort((a, b) => b.expectedROI - a.expectedROI);
};

app.get('/health', (req, res) => {
  res.json({ status: 'OK', timestamp: new Date().toISOString() });
});

app.get('/api/stocks', (req, res) => {
  const updatedStocks = mockStocks.map(stock => ({
    ...stock,
    price: Math.round((stock.price + (Math.random() - 0.5) * 2) * 100) / 100,
    lastUpdated: new Date().toISOString()
  }));
  res.json(updatedStocks);
});

app.get('/api/stocks/:symbol', (req, res) => {
  const { symbol } = req.params;
  const stock = mockStocks.find(s => s.symbol === symbol.toUpperCase());
  
  if (!stock) {
    return res.status(404).json({ error: 'Stock not found' });
  }
  
  res.json({
    ...stock,
    lastUpdated: new Date().toISOString(),
    marketCap: '$' + (Math.floor(Math.random() * 3000) + 500) + 'B',
    peRatio: (Math.random() * 40 + 15).toFixed(2),
    dividend: (Math.random() * 3 + 0.5).toFixed(2) + '%',
    yearHigh: (stock.price * 1.15).toFixed(2),
    yearLow: (stock.price * 0.75).toFixed(2)
  });
});

app.get('/api/stocks/:symbol/predict', (req, res) => {
  const { symbol } = req.params;
  const stock = mockStocks.find(s => s.symbol === symbol.toUpperCase());
  
  if (!stock) {
    return res.status(404).json({ error: 'Stock not found' });
  }
  
  const predictions = generatePredictions(symbol, stock.price);
  
  res.json({
    symbol: stock.symbol,
    currentPrice: stock.price,
    predictions,
    overallTrend: predictions[predictions.length - 1].predictedPrice > stock.price ? 'UPWARD' : 'DOWNWARD',
    avgConfidence: Math.round(
      predictions.reduce((sum, p) => sum + p.confidence, 0) / predictions.length
    )
  });
});

app.get('/api/recommendations', (req, res) => {
  const recommendations = generateRecommendations();
  res.json({
    recommendations,
    generatedAt: new Date().toISOString(),
    totalRecommendations: recommendations.length
  });
});

app.use((req, res) => {
  res.status(404).json({ error: 'Endpoint not found' });
});

app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ error: 'Internal server error' });
});

app.listen(PORT, () => {
  console.log(`🚀 Stock Predictor API running on http://localhost:${PORT}`);
  console.log(`📊 Health check: http://localhost:${PORT}/health`);
});
