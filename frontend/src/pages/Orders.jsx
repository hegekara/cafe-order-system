import { useState, useEffect } from 'react'
import { orderApi, categoryApi, tableApi } from '../api/client'

export default function Orders({ toast }) {
  const [orders, setOrders] = useState([])
  const [totalPrice, setTotalPrice] = useState(0)
  const [categories, setCategories] = useState([])
  const [tables, setTables] = useState([])
  const [loading, setLoading] = useState(true)
  const [form, setForm] = useState({
    title: '', description: '', price: '', categoryId: '', tableId: '', dateTime: ''
  })

  useEffect(() => {
    Promise.all([orderApi.list(), categoryApi.list(), tableApi.list()])
      .then(([o, c, t]) => {
        setOrders(o.orders)
        setTotalPrice(o.totalPrice || 0)
        setCategories(c.categories)
        setTables(t.tables)
      })
      .catch(() => toast('Failed to load data', 'error'))
      .finally(() => setLoading(false))
  }, [])

  const handleAdd = async (e) => {
    e.preventDefault()
    if (!form.title || !form.categoryId || !form.price) return toast('Title, category and price are required', 'error')

    try {
      const res = await orderApi.add({
        title: form.title,
        description: form.description || null,
        price: parseFloat(form.price),
        categoryId: parseInt(form.categoryId),
        tableId: form.tableId ? parseInt(form.tableId) : null,
        dateTime: form.dateTime || null,
      })

      setOrders(prev => [res.order, ...prev])
      setTotalPrice(prev => prev + res.order.price)
      setForm({ title: '', description: '', price: '', categoryId: '', tableId: '', dateTime: '' })
      toast('Order added', 'success')
    } catch (err) {
      toast(err.message, 'error')
    }
  }

  const handleDelete = async (id) => {
    try {
      await orderApi.delete(id)
      const deleted = orders.find(o => o.id === id)
      setOrders(prev => prev.filter(o => o.id !== id))
      if (deleted) setTotalPrice(prev => prev - deleted.price)
      toast('Order deleted', 'success')
    } catch (err) {
      toast(err.message, 'error')
    }
  }

  const fmt = (dt) => new Date(dt).toLocaleString('tr-TR', {
    day: '2-digit', month: '2-digit', year: 'numeric',
    hour: '2-digit', minute: '2-digit'
  })


  const grouped = orders.reduce((acc, order) => {
    const key = order.table ? order.table.name : 'No Table'
    if (!acc[key]) acc[key] = { orders: [], total: 0 }
    acc[key].orders.push(order)
    acc[key].total += order.price
    return acc
  }, {})

  const groupKeys = Object.keys(grouped).sort((a, b) => {
    if (a === 'No Table') return 1
    if (b === 'No Table') return -1
    return a.localeCompare(b)
  })

  return (
    <div>
      <div className="page-header">
        <div>
          <div className="page-title">Orders</div>
          <div className="page-subtitle">Manage customer orders</div>
        </div>
      </div>

      <div className="form-panel">
        <h3>New Order</h3>
        <form onSubmit={handleAdd}>
          <div className="form-row">
            <div className="form-group" style={{ flex: 2 }}>
              <label>Title *</label>
              <input
                value={form.title}
                onChange={e => setForm(p => ({ ...p, title: e.target.value }))}
                placeholder="e.g. Cheeseburger menu"
              />
            </div>
            <div className="form-group">
              <label>Price (₺) *</label>
              <input
                type="number"
                step="0.01"
                min="0"
                value={form.price}
                onChange={e => setForm(p => ({ ...p, price: e.target.value }))}
                placeholder="0.00"
              />
            </div>
            <div className="form-group">
              <label>Category *</label>
              <select
                value={form.categoryId}
                onChange={e => setForm(p => ({ ...p, categoryId: e.target.value }))}
              >
                <option value="">Select...</option>
                {categories.map(c => (
                  <option key={c.id} value={c.id}>{c.name}</option>
                ))}
              </select>
            </div>
            <div className="form-group">
              <label>Table</label>
              <select
                value={form.tableId}
                onChange={e => setForm(p => ({ ...p, tableId: e.target.value }))}
              >
                <option value="">No table</option>
                {tables.map(t => (
                  <option key={t.id} value={t.id}>{t.name}</option>
                ))}
              </select>
            </div>
          </div>
          <div className="form-row" style={{ marginTop: 12 }}>
            <div className="form-group" style={{ flex: 2 }}>
              <label>Description</label>
              <input
                value={form.description}
                onChange={e => setForm(p => ({ ...p, description: e.target.value }))}
                placeholder="Optional notes..."
              />
            </div>
            <div className="form-group" style={{ flex: 0, minWidth: '150px', justifyContent: 'flex-end' }}>
              <label style={{ visibility: 'hidden' }}>.</label>
              <button type="submit" className="btn btn-primary">+ Add Order</button>
            </div>
          </div>
        </form>
      </div>

      <div className="data-table-wrap">
        <div className="table-top">
          <div>
            <span className="table-label">All Orders</span>
            <span className="count-badge">{orders.length}</span>
          </div>
          <div style={{ fontSize: '1.2rem', fontWeight: 'bold', color: 'var(--accent, #f59e0b)' }}>
            Total Revenue: ₺{totalPrice.toFixed(2)}
          </div>
        </div>

        {loading ? (
          <div className="loading"><div className="spinner" /> Loading...</div>
        ) : orders.length === 0 ? (
          <div className="empty-state">// no orders yet</div>
        ) : (
          groupKeys.map(key => (
            <div key={key} style={{ marginBottom: 32 }}>
              <div style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                padding: '10px 16px',
                background: '#1a2626',
                borderRadius: '6px 6px 0 0',
                borderBottom: '2px solid #f59e0b',
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <span className="tag tag-blue" style={{ fontSize: '0.95rem', padding: '3px 12px' }}>{key}</span>
                  <span className="count-badge">{grouped[key].orders.length} order</span>
                </div>
                <span style={{ fontWeight: 700, color: '#27ae60', fontSize: '1.05rem' }}>
                  Table Total: ₺{grouped[key].total.toFixed(2)}
                </span>
              </div>
              <table>
                <thead>
                  <tr>
                    <th>ID</th>
                    <th>Title</th>
                    <th>Category</th>
                    <th>Price</th>
                    <th>Description</th>
                    <th>Date & Time</th>
                    <th></th>
                  </tr>
                </thead>
                <tbody>
                  {grouped[key].orders.map(o => (
                    <tr key={o.id}>
                      <td className="td-id">#{o.id}</td>
                      <td style={{ fontWeight: 500 }}>{o.title}</td>
                      <td>
                        <span className="tag tag-amber">{o.category?.name ?? '—'}</span>
                      </td>
                      <td style={{ fontWeight: 'bold', color: '#27ae60' }}>
                        ₺{o.price?.toFixed(2) || '0.00'}
                      </td>
                      <td className="td-mono">{o.description || '—'}</td>
                      <td className="td-mono">{fmt(o.dateTime)}</td>
                      <td>
                        <button className="btn btn-danger" onClick={() => handleDelete(o.id)}>
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ))
        )}
      </div>
    </div>
  )
}
