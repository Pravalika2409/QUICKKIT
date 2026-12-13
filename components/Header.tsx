'use client'
import Link from 'next/link'
import { useState } from 'react'
import { Zap, Menu, X } from 'lucide-react'

export default function Header() {
  const [open, setOpen] = useState(false)
  return <header className="site-header"><div className="container header-inner">
    <Link className="brand" href="/" onClick={() => setOpen(false)}><span className="brand-mark"><Zap size={19} fill="currentColor" /></span><span>quickkit<span className="brand-dot">.</span></span></Link>
    <nav className={open ? 'nav nav-open' : 'nav'}>
      <Link href="/#tools" onClick={() => setOpen(false)}>All tools</Link>
      <Link href="/about" onClick={() => setOpen(false)}>About</Link>
      <Link href="/contact" onClick={() => setOpen(false)}>Contact</Link>
    </nav>
    <div className="header-right"><span className="header-status"><i /> Free tools, always</span><button className="mobile-menu" onClick={() => setOpen(!open)} aria-label="Toggle navigation">{open ? <X /> : <Menu />}</button></div>
  </div></header>
}
