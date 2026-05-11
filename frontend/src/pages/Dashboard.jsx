import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import './Dashboard.css'

function Dashboard() {
  const [stocks, setStocks] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [lastUpdate, setLastUpdate] = useState(null)

  useEffect(() => {
    const fetchStocks = async () => {
      try {
        setLoading(true)
        const response = await fetch('/api/stocks')
        if (!response.ok) throw new Error('Failed to fetch stocks')
        const data = await response.json()
        setStocks(data)
        setLastUpdate(new Date())
        setError(null)
      } catch (err) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }

    fetchStocks()
    const interval = setInterval(fetchStocks, 30000)
    return () => clearInterval(interval)
  }, [])

  const formatTime = (date) => {
    if (!date) return ''
    return date.toLocaleTimeString()
  }

  return (
    <div className="dashboard">
      <div className="dashboard-header">
        <h1 className="title">📊 Market Dashboard</h1>
        <p className="subtitle">Real-time stock prices and market trends</p>
        {lastUpdate && (
          <p className="last-update">Last updated: {formatTime(lastUpdate)}</p>
        )}
      </div>

      {error && <div className="error">⚠️ {error}</div>}
      {loading && !stocks.length ? (
        <div className="loading">Loading market data...</div>
      ) : (
        <div className="stocks-grid">
          {stocks.map((stock) => (
            <Link
              key={stock.symbol}
              to={`/stock/${stock.symbol}`}
              className="stock-card"
            >
              <div className="stock-header">
                <h3>{stock.symbol}</h3>
                <span className={`change-badge ${stock.change >= 0 ? 'positive' : 'negative'}`}>
                  {stock.change >= 0 ? '▲' : '▼'} {stock.changePercent}%
                </span>
              </div>
              <p className="stock-name">{stock.name}</p>
              <p className="stock-price">${stock.price.toFixed(2)}</p>
              <p className="stock-volume">Vol: {stock.volume}</p>
              <span className="view-details">View Details →</span>
            </Link>
          ))}
        </div>
      )}
    </div>
  )
}

export default Dashboard
