'use client'

export default function TrackingPage() {
  return (
    <div style={{ padding: 32 }}>
      <h1 style={{ fontSize: 24, marginBottom: 24 }}>Tracking</h1>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 16 }}>
        <div style={{ background: 'white', border: '1px solid #e5e7eb', borderRadius: 8, padding: 24 }}>
          <div style={{ color: '#6b7280', fontSize: 14 }}>Won</div>
          <div style={{ fontSize: 28, fontWeight: 'bold', color: '#16a34a' }}>$0</div>
        </div>
        <div style={{ background: 'white', border: '1px solid #e5e7eb', borderRadius: 8, padding: 24 }}>
          <div style={{ color: '#6b7280', fontSize: 14 }}>Pending</div>
          <div style={{ fontSize: 28, fontWeight: 'bold', color: '#2563eb' }}>$0</div>
        </div>
        <div style={{ background: 'white', border: '1px solid #e5e7eb', borderRadius: 8, padding: 24 }}>
          <div style={{ color: '#6b7280', fontSize: 14 }}>Lost</div>
          <div style={{ fontSize: 28, fontWeight: 'bold', color: '#6b7280' }}>$0</div>
        </div>
      </div>
      <p style={{ marginTop: 24, color: '#6b7280' }}>Charts will appear here once estimates are created.</p>
    </div>
  )
}