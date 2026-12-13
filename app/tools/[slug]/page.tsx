import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { ArrowLeft, ShieldCheck, Zap, MousePointer2 } from 'lucide-react'
import { getTool, tools } from '@/lib/tools'
import ToolWorkspace from '@/components/ToolWorkspace'
import AdSlot from '@/components/AdSlot'

export function generateStaticParams() { return tools.map(tool => ({ slug: tool.slug })) }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  const tool = getTool(slug)
  if (!tool) return { title: 'Tool not found' }
  return { title: tool.name, description: `${tool.description} Free, simple and easy to use with QuickKit.` }
}
export default async function ToolPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const tool = getTool(slug)
  if (!tool) notFound()
  const Icon = tool.icon
  return <main className="workspace container"><Link className="back-link" href="/#tools"><ArrowLeft size={16} /> Back to all tools</Link><div className="workspace-head"><div><span className="eyebrow">QUICKKIT TOOL · {tool.category.toUpperCase()}</span><h1>{tool.name}</h1><p>{tool.description}</p></div><div className="workspace-badge"><Zap size={16} /> Free to use</div></div><div className="workspace-panel"><div className="tool-main"><div className="tool-workspace-icon"><Icon size={23} /></div><ToolWorkspace slug={tool.slug} name={tool.name} /><AdSlot label="Advertisement" /></div><aside className="workspace-aside"><ShieldCheck size={23} /><h3>Simple by design</h3><p>QuickKit tools are designed to be clear, quick and easy to use. No account needed.</p><div className="aside-line" /><span><Zap size={14} /> Fast and lightweight</span><span><MousePointer2 size={14} /> Easy to use</span><span><ShieldCheck size={14} /> Files stay on your device for browser-based processing</span></aside></div><section className="tool-note"><h2>About this tool</h2><p>{tool.description} Enter your details or select a file, follow the steps shown, and download or copy your result. For file tools, processing happens locally in your browser in this version.</p></section></main>
}
