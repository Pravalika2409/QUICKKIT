import Link from 'next/link'
import { Zap } from 'lucide-react'
const email = process.env.NEXT_PUBLIC_CONTACT_EMAIL || 'quickkit.contact@gmail.com'
export default function Footer() {
  return <footer className="site-footer"><div className="container footer-inner"><div className="footer-brand"><Link className="brand" href="/"><span className="brand-mark"><Zap size={17} fill="currentColor" /></span><span>quickkit<span className="brand-dot">.</span></span></Link><p>Everyday tools, made simple.</p><a href={`mailto:${email}`}>{email}</a></div><div className="footer-links"><Link href="/about">About</Link><Link href="/contact">Contact</Link><Link href="/privacy">Privacy</Link><Link href="/terms">Terms</Link></div><span className="copyright">© {new Date().getFullYear()} QuickKit. Built for everyday.</span></div></footer>
}
