import ToolDirectory from '@/components/ToolDirectory'
import AdSlot from '@/components/AdSlot'

export default function HomePage() {
  return <main className="home-content">
    <section className="home-heading">
      <div className="home-heading-copy">
        <span className="eyebrow">QUICKKIT WORKSPACE</span>
        <h1>What do you need<br/><span>to get done?</span></h1>
        <p>Practical tools for everyday tasks. Choose a tool, add your details and get a result — without the extra steps.</p>
      </div>
      <div className="home-heading-meta"><span className="online-dot"/><strong>18 tools</strong><small>ready to explore</small></div>
    </section>
    <section className="directory-panel" id="tools">
      <div className="directory-title"><div><span className="eyebrow">THE TOOL LIBRARY</span><h2>All tools</h2><p>Find the right tool and get straight to work.</p></div></div>
      <ToolDirectory />
    </section>
    <div className="home-ad"><AdSlot /></div>
  </main>
}
