import Link from 'next/link'
import { Home, Grid2X2, Calculator, FileText, Image, ArrowLeftRight, QrCode, GraduationCap, Mail, Info, Sparkles } from 'lucide-react'

const groups = [
  { title: 'WORKSPACE', items: [{ label: 'Home', href: '/', icon: Home }, { label: 'All tools', href: '/#tools', icon: Grid2X2 }] },
  { title: 'TOOL CATEGORIES', items: [
    { label: 'Calculators', href: '/#tools', icon: Calculator },
    { label: 'PDF tools', href: '/#tools', icon: FileText },
    { label: 'Image tools', href: '/#tools', icon: Image },
    { label: 'Text tools', href: '/#tools', icon: FileText },
    { label: 'Converters', href: '/#tools', icon: ArrowLeftRight },
    { label: 'Generators', href: '/#tools', icon: QrCode },
  ]},
  { title: 'QUICK LINKS', items: [{ label: 'Student tools', href: '/#tools', icon: GraduationCap }, { label: 'About QuickKit', href: '/about', icon: Info }, { label: 'Contact', href: '/contact', icon: Mail }] }
]

export default function Sidebar() {
  return <aside className="app-sidebar">
    <div className="sidebar-intro"><span className="sidebar-kicker">YOUR TOOL SPACE</span><p>Everything useful,<br/><strong>in one place.</strong></p></div>
    {groups.map(group => <section className="sidebar-group" key={group.title}>
      <h2>{group.title}</h2>
      {group.items.map(item => { const Icon = item.icon; return <Link className="sidebar-link" href={item.href} key={item.label}><Icon size={18}/><span>{item.label}</span></Link> })}
    </section>)}
    <div className="sidebar-note"><Sparkles size={17}/><div><strong>QuickKit promise</strong><span>Simple tools. No fuss.</span></div></div>
  </aside>
}
