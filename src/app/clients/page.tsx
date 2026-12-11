'use client'
import { useEffect, useState } from 'react'
import { createClient } from '@/lib/supabase/client'

export default function ClientsPage() {
  const [list, setList] = useState<any[]>([])
  const supabase = createClient()

  useEffect(() => {
    supabase.from('clients').select('*').then(({ data }) => setList(data || []))
  }, [])

  async function add() {
    const first = window.prompt('First name:')
    if (!first) return
    const last = window.prompt('Last name:') || ''
    await supabase.from('clients').insert({ first_name: first, last_name: last })
    const { data } = await supabase.from('clients').select('*')
    setList(data || [])
  }

  return (
    <div style={{ padding: '32px 32px 32px 48px' }}>
      <h1 style={{ fontSize: 28, marginBottom: 16 }}>Clients</h1>
      <button onClick={add} style={{ background: '#16a34a', color: 'white', border: 'none', padding: '8px 16px', borderRadius: 6, marginBottom: 16 }}>+ Add Client</button>
      {list.map(c => (
        <div key={c.id} style={{ border: '1px solid #ccc', padding: 12, marginBottom: 8, background: 'white', borderRadius: 8 }}>
          {c.first_name} {c.last_name}
        </div>
      ))}
    </div>
  )
}