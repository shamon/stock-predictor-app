import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import './Recommendations.css'

function Recommendations() {
  const [recommendations, setRecommendations] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    const fetchRecommendations = async () => {
      try {
        setLoading(true)
        const response = await fetch('/api/recommendations')
        if (!response.ok) throw new Error('Failed to fetch recommendations')
        const data = await response.json()
        setRecommendations(data.recommendations)
        setError(null)
      } catch (err) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }

    fetchRecommendations()
  }, [])

  const getRiskColor = (risk) => {
    switch (risk) {
      case 'Low':
        return 'low-risk'
      case 'Medium':
        return 'medium-risk'
      case 'High':
        return 'high-risk'
      default:
        return ''
    }
  }

  return (
    <div className="recommendations">
      <div className="recommendations-header">
        <h1 className="title">🎯 Buy Recommendations</h1>
        <p className="subtitle">AI-powered stock suggestions</p>
      </div>

      {error && <div className="error">⚠️ {error}</div>}
      {loading ? (
        <div className="loading">Loading recommendations...</div>
      ) : (
        <div className="recommendations-list">
          {recommendations.map((rec, idx) => (
            <div key={rec.symbol} className="recommendation-card">
              <div className="rank-badge">#{idx + 1}</div>
              <Link to={`/stock/${rec.symbol}`} className="rec-header">
                <div>
                  <h3>{rec.symbol}</h3>
                  <p>{rec.name}</p>
                </div>
              </Link>

              <div className="metrics">
                <div className="metric-box">
                  <span className="metric-label">Expected ROI</span>
                  <span className="metric-value roi">{rec.expectedROI.toFixed(2)}%</span>
                </div>
                <div className="metric-box">
                  <span className="metric-label">Confidence</span>
                  <span className="metric-value">{rec.confidence}%</span>
                </div>
                <div className="metric-box">
                  <span className="metric-label">Risk</span>
                  <span className={`risk-badge ${getRiskColor(rec.risk)}`}>{rec.risk}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default Recommendations
