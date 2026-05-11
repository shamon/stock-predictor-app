import { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import './StockDetail.css'

function StockDetail() {
  const { symbol } = useParams()
  const [stock, setStock] = useState(null)
  const [predictions, setPredictions] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true)
        const stockRes = await fetch(`/api/stocks/${symbol}`)
        if (!stockRes.ok) throw new Error('Stock not found')
        const stockData = await stockRes.json()
        setStock(stockData)

        const predRes = await fetch(`/api/stocks/${symbol}/predict`)
        if (!predRes.ok) throw new Error('Failed to fetch predictions')
        const predData = await predRes.json()
        setPredictions(predData)

        setError(null)
      } catch (err) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }

    fetchData()
  }, [symbol])

  if (loading) return <div className="loading">Loading stock data...</div>
  if (error) return <div className="error">⚠️ {error}</div>
  if (!stock) return <div className="error">Stock not found</div>

  return (
    <div className="stock-detail">
      <Link to="/" className="back-link">← Back to Dashboard</Link>

      <div className="detail-container">
        <div className="stock-info-card">
          <div className="stock-header">
            <div>
              <h1>{stock.symbol}</h1>
              <p className="company-name">{stock.name}</p>
            </div>
            <span className={`big-change ${stock.change >= 0 ? 'positive' : 'negative'}`}>
              {stock.change >= 0 ? '▲' : '▼'} {stock.changePercent}%
            </span>
          </div>

          <div className="price-section">
            <p className="price-label">Current Price</p>
            <p className="price">${stock.price.toFixed(2)}</p>
          </div>

          <div className="metrics-grid">
            <div className="metric">
              <span className="metric-label">Market Cap</span>
              <span className="metric-value">{stock.marketCap}</span>
            </div>
            <div className="metric">
              <span className="metric-label">P/E Ratio</span>
              <span className="metric-value">{stock.peRatio}</span>
            </div>
            <div className="metric">
              <span className="metric-label">Dividend</span>
              <span className="metric-value">{stock.dividend}</span>
            </div>
          </div>
        </div>

        {predictions && (
          <div className="predictions-card">
            <h2>7-Day Price Predictions</h2>
            <p className="confidence-info">Average Confidence: <strong>{predictions.avgConfidence}%</strong></p>
            <div className="predictions-list">
              {predictions.predictions.map((pred, idx) => (
                <div key={idx} className="prediction-item">
                  <span className="day-label">Day {pred.day}</span>
                  <span className="predicted-price">${pred.predictedPrice.toFixed(2)}</span>
                  <span className="confidence-score">{pred.confidence.toFixed(1)}%</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default StockDetail
