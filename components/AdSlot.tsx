'use client'
import Script from 'next/script'

/* This slot stays disabled until an approved AdSense publisher ID and ad-unit ID are configured. */
declare global { interface Window { adsbygoogle?: unknown[] } }
export default function AdSlot({ label = 'Advertisement' }: { label?: string }) {
  const publisher = process.env.NEXT_PUBLIC_ADSENSE_CLIENT
  const slot = process.env.NEXT_PUBLIC_ADSENSE_SLOT
  if (!publisher || !slot) return null
  return <><Script id="quickkit-adsense" async strategy="afterInteractive" src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${publisher}`} crossOrigin="anonymous" onLoad={() => { try { (window.adsbygoogle = window.adsbygoogle || []).push({}) } catch { /* Ad requests can be blocked by browser settings. */ } }} /><div className="ad-slot" aria-label={label}><span>{label}</span><ins className="adsbygoogle" style={{ display: 'block' }} data-ad-client={publisher} data-ad-slot={slot} data-ad-format="auto" data-full-width-responsive="true" /></div></>
}
