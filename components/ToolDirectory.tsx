'use client'
import { useMemo, useState } from 'react'
import { Search, X } from 'lucide-react'
import { categories, tools } from '@/lib/tools'
import ToolCard from '@/components/ToolCard'
export default function ToolDirectory() {
  const [active, setActive] = useState<string>('All tools')
  const [query, setQuery] = useState('')
  const filtered = useMemo(() => tools.filter(tool => (active === 'All tools' || tool.category === active) && `${tool.name} ${tool.description} ${tool.category} ${tool.keywords}`.toLowerCase().includes(query.toLowerCase())), [active, query])
  return <><div className="tool-controls"><div className="category-tabs">{categories.map(category => <button key={category} className={active === category ? 'active' : ''} onClick={() => setActive(category)}>{category}</button>)}</div><label className="search-box"><Search size={17} /><input value={query} onChange={event => setQuery(event.target.value)} placeholder="Search tools..." aria-label="Search tools" />{query && <button onClick={() => setQuery('')} aria-label="Clear search"><X size={15} /></button>}</label></div>{filtered.length ? <div className="tool-grid">{filtered.map(tool => <ToolCard key={tool.slug} tool={tool} />)}</div> : <div className="empty-state"><Search size={24} /><h3>No tools found</h3><p>Try another search or choose a different category.</p><button onClick={() => { setQuery(''); setActive('All tools') }}>Clear filters</button></div>}</>
}
