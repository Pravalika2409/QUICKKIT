import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import type { Tool } from '@/lib/tools'
export default function ToolCard({ tool }: { tool: Tool }) {
  const Icon = tool.icon
  const tone = tool.category === 'PDF Tools' ? 'red' : tool.category === 'Image Tools' ? 'violet' : tool.category === 'Text Tools' ? 'blue' : tool.category === 'Generators' ? 'green' : 'blue'
  return <Link className="tool-card" href={`/tools/${tool.slug}`}><div className={`tool-icon ${tone}`}><Icon size={21} /></div><div className="tool-card-top">{'tag' in tool && tool.tag ? <span className="tag">{tool.tag}</span> : null}<ArrowRight className="card-arrow" size={17} /></div><h3>{tool.name}</h3><p>{tool.description}</p><span className="tool-category">{tool.category}</span></Link>
}
