import { useState, useEffect } from 'react'
import './App.css'
import UserCard from './components/UserCard'
import StatusSummary from './components/StatusSummary'

function App() {
  const [users, setUsers] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [filter, setFilter] = useState('all') // all, available, unavailable

  useEffect(() => {
    fetchUsers()
  }, [])

  const fetchUsers = async () => {
    try {
      setLoading(true)
      const response = await fetch('/api/users')
      if (!response.ok) throw new Error('Failed to fetch users')
      const data = await response.json()
      setUsers(data)
      setError(null)
    } catch (err) {
      setError(err.message)
      console.error('Error fetching users:', err)
    } finally {
      setLoading(false)
    }
  }

  const handleAvailabilityToggle = async (userId, currentStatus) => {
    const newStatus = !currentStatus

    // Optimistic update
    setUsers(prevUsers =>
      prevUsers.map(user =>
        user.id === userId
          ? { ...user, isAvailable: newStatus ? 1 : 0 }
          : user
      )
    )

    try {
      const response = await fetch(`/api/users/${userId}/availability`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ isAvailable: newStatus }),
      })

      if (!response.ok) throw new Error('Failed to update availability')

      const updatedUser = await response.json()
      
      // Update with server response
      setUsers(prevUsers =>
        prevUsers.map(user =>
          user.id === userId ? updatedUser : user
        )
      )
    } catch (err) {
      console.error('Error updating availability:', err)
      // Revert optimistic update on error
      setUsers(prevUsers =>
        prevUsers.map(user =>
          user.id === userId
            ? { ...user, isAvailable: currentStatus ? 1 : 0 }
            : user
        )
      )
      alert('Failed to update availability. Please try again.')
    }
  }

  const filteredUsers = users.filter(user => {
    if (filter === 'available') return user.isAvailable === 1
    if (filter === 'unavailable') return user.isAvailable === 0
    return true
  })

  const availableCount = users.filter(u => u.isAvailable === 1).length
  const totalCount = users.length

  if (loading) {
    return (
      <div className="app">
        <div className="loading">
          <div className="spinner"></div>
          <p>Loading team members...</p>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="app">
        <div className="error">
          <h2>⚠️ Error</h2>
          <p>{error}</p>
          <button onClick={fetchUsers} className="retry-button">
            Retry
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="app">
      <header className="app-header">
        <h1>🎯 Team Availability Tracker</h1>
        <p>Monitor and manage team member availability in real-time</p>
      </header>

      <StatusSummary
        availableCount={availableCount}
        totalCount={totalCount}
      />

      <div className="filter-bar">
        <button
          className={`filter-button ${filter === 'all' ? 'active' : ''}`}
          onClick={() => setFilter('all')}
        >
          All ({totalCount})
        </button>
        <button
          className={`filter-button ${filter === 'available' ? 'active' : ''}`}
          onClick={() => setFilter('available')}
        >
          Available ({availableCount})
        </button>
        <button
          className={`filter-button ${filter === 'unavailable' ? 'active' : ''}`}
          onClick={() => setFilter('unavailable')}
        >
          Unavailable ({totalCount - availableCount})
        </button>
      </div>

      <div className="users-grid">
        {filteredUsers.length === 0 ? (
          <div className="empty-state">
            <p>No team members found with the selected filter.</p>
          </div>
        ) : (
          filteredUsers.map(user => (
            <UserCard
              key={user.id}
              user={user}
              onToggleAvailability={handleAvailabilityToggle}
            />
          ))
        )}
      </div>
    </div>
  )
}

export default App
