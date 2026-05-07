import { useState, useEffect } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import { systemApi } from '../api/client'

const NAV = [
  { key: 'orders', path: '/orders', label: 'Orders', },
  { key: 'categories', path: '/categories', label: 'Categories', },
  { key: 'tables', path: '/tables', label: 'Tables', },
  { key: 'system', path: '/system', label: 'System', },
]

export default function Sidebar() {
  const navigate = useNavigate()
  const location = useLocation()
  const [healthy, setHealthy] = useState(null)

  useEffect(() => {
    systemApi.health()
      .then(() => setHealthy(true))
      .catch(() => setHealthy(false))
  }, [])

  return (
    <aside className="sidebar">
      <div className="sidebar-logo">
        <div className="logo-tag">System</div>
        <h1>Cafe Order<br />Tracking</h1>
      </div>

      <nav className="sidebar-nav">
        <div className="nav-section-label">Management</div>
        {NAV.map(item => (
          <button
            key={item.key}
            className={`nav-item ${location.pathname === item.path ? 'active' : ''}`}
            onClick={() => navigate(item.path)}
          >
            {item.label}
          </button>
        ))}
      </nav>

      <div className="sidebar-footer">
        <div className="health-badge">
          <div className={`health-dot ${healthy === true ? 'ok' : ''}`} />
          {healthy === null ? 'checking...' : healthy ? 'api online' : 'api offline'}
        </div>
      </div>
    </aside>
  )
}