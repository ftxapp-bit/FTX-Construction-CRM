'use client'

import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import { createClient } from '@/lib/supabase/client'
import { useEffect, useState } from 'react'

export default function Sidebar() {
  const pathname = usePathname()
  const router = useRouter()
  const supabase = createClient()
  const [email, setEmail] = useState('')

  useEffect(() => {
    supabase.auth.getUser().then(({ data }) => setEmail(data.user?.email || ''))
  }, [])

  async function signOut() {
    await supabase.auth.signOut()
    router.push('/login')
  }

  const links = [
    { href: '/', label: '🏠 Home' },
    { href: '/estimates', label: 'Estimates' },
    { href: '/invoices', label: 'Invoices' },
    { href: '/jobs', label: 'Jobs' },
    { href: '/clients', label: 'Clients' },
    { href: '/tracking', label: 'Tracking' },
  ]

  return (
    <aside style={{ width: 220, background: '#1f2937', color: 'white', minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <div style={{ padding: 16, fontWeight: 'bold', fontSize: 18, borderBottom: '1px solid #374151' }}>FTX CRM</div>
      <nav style={{ flex: 1, padding: 8 }}>
        {links.map(link => (
          <Link key={link.href} href={link.href} style={{
            display: 'block', padding: '10px 12px', borderRadius: 6, marginBottom: 4, textDecoration: 'none',
            background: pathname === link.href ? '#374151' : 'transparent',
            color: pathname === link.href ? '#4ade80' : 'white'
          }}>
            {link.label}
          </Link>
        ))}
      </nav>
      <div style={{ padding: 16, borderTop: '1px solid #374151', fontSize: 12 }}>
        <div style={{ color: '#9ca3af', marginBottom: 8 }}>{email}</div>
        <button onClick={signOut} style={{ background: 'none', border: 'none', color: '#d1d5db', cursor: 'pointer' }}>Sign out</button>
      </div>
    </aside>
  )
}
