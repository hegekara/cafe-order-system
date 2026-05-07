import { useState, useEffect } from 'react'
import { tableApi } from '../api/client'

export default function Tables({ toast }) {
  const [tables, setTables] = useState([])
  const [loading, setLoading] = useState(true)
  const [name, setName] = useState('')

  useEffect(() => {
    tableApi.list()
      .then(r => setTables(r.tables))
      .catch(() => toast('Failed to load tables', 'error'))
      .finally(() => setLoading(false))
  }, [])

  const handleAdd = async (e) => {
    e.preventDefault()
    if (!name.trim()) return toast('Table name is required', 'error')

    try {
      const res = await tableApi.add({ name: name.trim() })
      setTables(prev => [...prev, res.table].sort((a, b) => a.name.localeCompare(b.name)))
      setName('')
      toast('Table added', 'success')
    } catch (err) {
      toast(err.message, 'error')
    }
  }

  const handleDelete = async (id) => {
    try {
      await tableApi.delete(id)
      setTables(prev => prev.filter(t => t.id !== id))
      toast('Table deleted', 'success')
    } catch (err) {
      toast(err.message, 'error')
    }
  }

  return (
    <div>
      <div className="page-header">
        <div>
          <div className="page-title">Tables</div>
          <div className="page-subtitle">Manage cafe tables</div>
        </div>
      </div>

      <div className="form-panel">
        <h3>New Table</h3>
        <form onSubmit={handleAdd}>
          <div className="form-row">
            <div className="form-group">
              <label>Table Name *</label>
              <input
                value={name}
                onChange={e => setName(e.target.value)}
                placeholder="e.g. M5, B3, Terrace-1"
              />
            </div>
            <div className="form-group" style={{ flex: 0, minWidth: 'auto', justifyContent: 'flex-end' }}>
              <label style={{ visibility: 'hidden' }}>.</label>
              <button type="submit" className="btn btn-primary">+ Add Table</button>
            </div>
          </div>
        </form>
      </div>

      <div className="data-table-wrap">
        <div className="table-top">
          <span className="table-label">All Tables</span>
          <span className="count-badge">{tables.length}</span>
        </div>

        {loading ? (
          <div className="loading"><div className="spinner" /> Loading...</div>
        ) : tables.length === 0 ? (
          <div className="empty-state">// no tables yet</div>
        ) : (
          <table>
            <thead>
              <tr>
                <th>ID</th>
                <th>Name</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {tables.map(t => (
                <tr key={t.id}>
                  <td className="td-id">#{t.id}</td>
                  <td>
                    <span className="tag tag-blue">{t.name}</span>
                  </td>
                  <td>
                    <button className="btn btn-danger" onClick={() => handleDelete(t.id)}>
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  )
}
