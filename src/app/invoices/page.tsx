'use client'
import { useEffect, useState } from 'react'
import { createClient } from '@/lib/supabase/client'

export default function InvoicesPage() {
  const [invoices, setInvoices] = useState<any[]>([])
  const supabase = createClient()

  useEffect(() => { load() }, [])
  async function load() {
    const { data } = await supabase.from('invoices').select('*').order('created_at', { ascending: false })
    setInvoices(data || [])
  }
  async function create() {
    const name = window.prompt('Invoice name:')
    if (!name) return
    await supabase.from('invoices').insert({ name, status: 'Draft' })
    load()
  }

  return (
    <div style={{ padding: '32px 32px 32px 80px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
        <h1 style={{ fontSize: 28, margin: 0 }}>Invoices</h1>
        <button onClick={create} style={{ background: '#16a34a', color: 'white', border: 'none', padding: '8px 16px', borderRadius: 6 }}>+ New Invoice</button>
      </div>
      {invoices.length === 0 && <p style={{ color: '#6b7280' }}>No invoices yet.</p>}
      {invoices.map(inv => (
        <div key={inv.id} style={{ border: '1px solid #ccc', padding: 16, marginBottom: 8, borderRadius: 8, background: 'white' }}>
          <div style={{ fontWeight: 600 }}>{inv.name}</div>
          <div style={{ color: '#6b7280' }}>{inv.status}</div>
        </div>
      ))}
    </div>
  )
}