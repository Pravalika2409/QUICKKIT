import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'
export default function NotFound() { return <main className="container info-page"><span className="eyebrow">404 · PAGE NOT FOUND</span><h1>This page took a wrong turn.</h1><p>The tool or page you're looking for doesn't exist. Head back to QuickKit and find another useful tool.</p><Link className="primary-btn" href="/"><ArrowLeft size={16}/> Back to QuickKit</Link></main> }
