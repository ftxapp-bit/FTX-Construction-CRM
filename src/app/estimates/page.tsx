'use client'
import { useEffect, useState } from 'react'
import { createClient } from '@/lib/supabase/client'

export default function EstimatesPage() {
  const [estimates, setEstimates] = useState<any[]>([])
  const supabase = createClient()

  useEffect(() => { load() }, [])
  async function load() {
    const { data } = await supabase.from('estimates').select('*').order('created_at', { ascending: false })
    setEstimates(data || [])
  }
  async function create() {
    const name = window.prompt('Estimate name:')
    if (!name) return
    await supabase.from('estimates').insert({ name, status: 'Draft' })
    load()
  }

  return (
    <div style={{ padding: '32px 32px 32px 48px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
        <h1 style={{ fontSize: 28, margin: 0 }}>Estimates</h1>
        <button onClick={create} style={{ background: '#16a34a', color: 'white', border: 'none', padding: '8px 16px', borderRadius: 6 }}>+ New Estimate</button>
      </div>
      {estimates.length === 0 && <p style={{ color: '#6b7280' }}>No estimates yet.</p>}
      {estimates.map(e => (
        <div key={e.id} style={{ border: '1px solid #ccc', padding: 16, marginBottom: 8, borderRadius: 8, background: 'white' }}>
          <div style={{ fontWeight: 600 }}>{e.name}</div>
          <div style={{ color: '#6b7280' }}>{e.status}</div>
        </div>
      ))}
    </div>
  )
}