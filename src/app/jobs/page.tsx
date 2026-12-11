'use client'
import { useEffect, useState } from 'react'
import { createClient } from '@/lib/supabase/client'

export default function JobsPage() {
  const [jobs, setJobs] = useState<any[]>([])
  const [selected, setSelected] = useState<any>(null)
  const supabase = createClient()

  useEffect(() => { load() }, [])
  async function load() {
    const { data } = await supabase.from('jobs').select('*').order('created_at', { ascending: false })
    setJobs(data || [])
  }
  async function create() {
    const name = window.prompt('Job name:')
    if (!name) return
    const client = window.prompt('Client:') || ''
    await supabase.from('jobs').insert({ name, client })
    load()
  }

  return (
    <div style={{ padding: '32px 32px 32px 48px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
        <h1 style={{ fontSize: 28, margin: 0 }}>Jobs</h1>
        <button onClick={create} style={{ background: '#16a34a', color: 'white', border: 'none', padding: '8px 16px', borderRadius: 6 }}>+ New Job</button>
      </div>
      {jobs.map(job => (
        <div key={job.id} onClick={() => setSelected(job)} style={{ border: '1px solid #ccc', padding: 16, marginBottom: 8, borderRadius: 8, cursor: 'pointer', background: selected?.id === job.id ? '#f0fdf4' : 'white' }}>
          <div style={{ fontWeight: 600 }}>{job.name}</div>
          <div style={{ color: '#6b7280' }}>{job.client}</div>
        </div>
      ))}
    </div>
  )
}