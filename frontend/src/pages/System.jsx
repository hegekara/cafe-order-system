import { useState, useEffect } from 'react'
import { systemApi } from '../api/client'

export default function System({ toast }) {
  const [info, setInfo] = useState(null)
  const [health, setHealth] = useState(null)
  const [loading, setLoading] = useState(true)

  const fetchAll = () => {
    setLoading(true)
    Promise.all([systemApi.info(), systemApi.health()])
      .then(([i, h]) => { setInfo(i); setHealth(h) })
      .catch(() => toast('Failed to reach API', 'error'))
      .finally(() => setLoading(false))
  }

  useEffect(() => { fetchAll() }, [])

  return (
    <div>
      <div className="page-header">
        <div>
          <div className="page-title">System</div>
          <div className="page-subtitle">Container & API information</div>
        </div>
        <button className="btn btn-ghost" onClick={fetchAll}>↻ Refresh</button>
      </div>

      {loading ? (
        <div className="loading"><div className="spinner" /> Fetching system info...</div>
      ) : (
        <>
          {health && (
            <div className="info-grid" style={{ marginBottom: 24 }}>
              <div className="info-card" style={{ borderColor: 'rgba(58,170,106,0.3)' }}>
                <div className="info-card-label">Health Status</div>
                <div className="info-card-value" style={{ color: 'var(--success)', display: 'flex', alignItems: 'center', gap: 8 }}>
                  <span style={{ fontSize: 18 }}>●</span> {health.durum}
                </div>
              </div>
            </div>
          )}

          {info && (
            <div className="info-grid">
              {[
                { label: 'Container Name', value: info.containerAdi, mono: true },
                { label: 'Hostname', value: info.hostAdi, mono: true },
                { label: 'Operating System', value: info.isletimSistemi, mono: false },
                { label: '.NET Version', value: info.dotnetVersiyon, mono: true },
                { label: 'Environment', value: info.ortam, mono: true },
                { label: 'Server Time', value: new Date(info.zaman).toLocaleString('tr-TR'), mono: true },
              ].map(item => (
                <div className="info-card" key={item.label}>
                  <div className="info-card-label">{item.label}</div>
                  <div className={`info-card-value ${item.mono ? 'mono' : ''}`}>{item.value}</div>
                </div>
              ))}

              <div className="info-card" style={{ gridColumn: '1 / -1' }}>
                <div className="info-card-label">IP Addresses</div>
                <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginTop: 4 }}>
                  {info.ipAdresleri?.map(ip => (
                    <span key={ip} className="tag tag-amber">{ip}</span>
                  ))}
                </div>
              </div>
            </div>
          )}
        </>
      )}
    </div>
  )
}
