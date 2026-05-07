import { Routes, Route, Navigate } from 'react-router-dom'
import { useState, useCallback } from 'react'
import Sidebar from './components/Sidebar'
import { ToastContainer } from './components/Toast'
import Orders from './pages/Orders'
import Categories from './pages/Categories'
import Tables from './pages/Tables'
import System from './pages/System'

let toastId = 0

export default function App() {
  const [toasts, setToasts] = useState([])

  const addToast = useCallback((message, type = 'success') => {
    const id = ++toastId
    setToasts(prev => [...prev, { id, message, type }])
  }, [])

  const removeToast = useCallback((id) => {
    setToasts(prev => prev.filter(t => t.id !== id))
  }, [])

  return (
    <div className="layout">
      <Sidebar />
      <main className="main-content">
        <Routes>
          <Route path="/" element={<Navigate to="/orders" replace />} />
          <Route path="/orders" element={<Orders toast={addToast} />} />
          <Route path="/categories" element={<Categories toast={addToast} />} />
          <Route path="/tables" element={<Tables toast={addToast} />} />
          <Route path="/system" element={<System toast={addToast} />} />
          <Route path="*" element={<Navigate to="/orders" replace />} />
        </Routes>
      </main>
      <ToastContainer toasts={toasts} onRemove={removeToast} />
    </div>
  )
}