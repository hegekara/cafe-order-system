import { useState, useEffect } from 'react'
import { categoryApi } from '../api/client'

export default function Categories({ toast }) {
  const [categories, setCategories] = useState([])
  const [loading, setLoading] = useState(true)
  const [name, setName] = useState('')

  useEffect(() => {
    categoryApi.list()
      .then(r => setCategories(r.categories))
      .catch(() => toast('Failed to load categories', 'error'))
      .finally(() => setLoading(false))
  }, [])

  const handleAdd = async (e) => {
    e.preventDefault()
    if (!name.trim()) return toast('Name is required', 'error')

    try {
      const res = await categoryApi.add({ name: name.trim() })
      setCategories(prev => [...prev, res.category].sort((a, b) => a.name.localeCompare(b.name)))
      setName('')
      toast('Category added', 'success')
    } catch (err) {
      toast(err.message, 'error')
    }
  }

  const handleDelete = async (id) => {
    try {
      await categoryApi.delete(id)
      setCategories(prev => prev.filter(c => c.id !== id))
      toast('Category deleted', 'success')
    } catch (err) {
      toast(err.message, 'error')
    }
  }

  return (
    <div>
      <div className="page-header">
        <div>
          <div className="page-title">Categories</div>
          <div className="page-subtitle">Manage menu categories</div>
        </div>
      </div>

      <div className="form-panel">
        <h3>New Category</h3>
        <form onSubmit={handleAdd}>
          <div className="form-row">
            <div className="form-group">
              <label>Category Name *</label>
              <input
                value={name}
                onChange={e => setName(e.target.value)}
                placeholder="e.g. Dessert"
              />
            </div>
            <div className="form-group" style={{ flex: 0, minWidth: 'auto', justifyContent: 'flex-end' }}>
              <label style={{ visibility: 'hidden' }}>.</label>
              <button type="submit" className="btn btn-primary">+ Add Category</button>
            </div>
          </div>
        </form>
      </div>

      <div className="data-table-wrap">
        <div className="table-top">
          <span className="table-label">All Categories</span>
          <span className="count-badge">{categories.length}</span>
        </div>

        {loading ? (
          <div className="loading"><div className="spinner" /> Loading...</div>
        ) : categories.length === 0 ? (
          <div className="empty-state">// no categories yet</div>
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
              {categories.map(c => (
                <tr key={c.id}>
                  <td className="td-id">#{c.id}</td>
                  <td>
                    <span className="tag tag-amber">{c.name}</span>
                  </td>
                  <td>
                    <button className="btn btn-danger" onClick={() => handleDelete(c.id)}>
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
