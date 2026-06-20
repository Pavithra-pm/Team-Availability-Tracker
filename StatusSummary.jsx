import './StatusSummary.css'

function StatusSummary({ availableCount, totalCount }) {
  const unavailableCount = totalCount - availableCount
  const availabilityPercentage = totalCount > 0 
    ? Math.round((availableCount / totalCount) * 100) 
    : 0

  return (
    <div className="status-summary">
      <div className="summary-card available-card">
        <div className="summary-icon">✅</div>
        <div className="summary-content">
          <div className="summary-number">{availableCount}</div>
          <div className="summary-label">Available</div>
        </div>
      </div>

      <div className="summary-card unavailable-card">
        <div className="summary-icon">⛔</div>
        <div className="summary-content">
          <div className="summary-number">{unavailableCount}</div>
          <div className="summary-label">Unavailable</div>
        </div>
      </div>

      <div className="summary-card total-card">
        <div className="summary-icon">👥</div>
        <div className="summary-content">
          <div className="summary-number">{totalCount}</div>
          <div className="summary-label">Total Team</div>
        </div>
      </div>

      <div className="summary-card percentage-card">
        <div className="summary-icon">📊</div>
        <div className="summary-content">
          <div className="summary-number">{availabilityPercentage}%</div>
          <div className="summary-label">Availability Rate</div>
        </div>
      </div>
    </div>
  )
}

export default StatusSummary
