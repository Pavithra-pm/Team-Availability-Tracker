import { useState } from 'react'
import './UserCard.css'

function UserCard({ user, onToggleAvailability }) {
  const [isToggling, setIsToggling] = useState(false)
  const isAvailable = user.isAvailable === 1

  const handleToggle = async () => {
    if (isToggling) return
    
    setIsToggling(true)
    try {
      await onToggleAvailability(user.id, isAvailable)
    } finally {
      // Add slight delay for better UX
      setTimeout(() => setIsToggling(false), 300)
    }
  }

  const formatLastUpdated = (dateString) => {
    if (!dateString) return 'Never'
    const date = new Date(dateString)
    const now = new Date()
    const diffMs = now - date
    const diffMins = Math.floor(diffMs / 60000)
    
    if (diffMins < 1) return 'Just now'
    if (diffMins < 60) return `${diffMins}m ago`
    
    const diffHours = Math.floor(diffMins / 60)
    if (diffHours < 24) return `${diffHours}h ago`
    
    const diffDays = Math.floor(diffHours / 24)
    return `${diffDays}d ago`
  }

  return (
    <div className={`user-card ${isAvailable ? 'available' : 'unavailable'}`}>
      <div className="user-card-header">
        <div className="user-avatar">
          {user.name.split(' ').map(n => n[0]).join('')}
        </div>
        <div className="user-info">
          <h3 className="user-name">{user.name}</h3>
          <p className="user-role">{user.role}</p>
        </div>
      </div>

      <div className="user-card-body">
        <div className="user-email">
          <span className="email-icon">✉️</span>
          {user.email}
        </div>
        
        <div className="availability-section">
          <div className="availability-status">
            <span className={`status-indicator ${isAvailable ? 'online' : 'offline'}`}></span>
            <span className="status-text">
              {isAvailable ? 'Available' : 'Unavailable'}
            </span>
          </div>
          
          <label className="toggle-switch">
            <input
              type="checkbox"
              checked={isAvailable}
              onChange={handleToggle}
              disabled={isToggling}
            />
            <span className="toggle-slider"></span>
          </label>
        </div>

        <div className="last-updated">
          Last updated: {formatLastUpdated(user.lastUpdated)}
        </div>
      </div>
    </div>
  )
}

export default UserCard
