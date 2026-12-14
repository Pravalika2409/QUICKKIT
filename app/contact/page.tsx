import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Contact QuickKit',
  description: 'Contact QuickKit Support with questions, feedback or suggestions.',
}

const email = process.env.NEXT_PUBLIC_CONTACT_EMAIL || 'quickkit.contact@gmail.com'

export default function ContactPage() {
  return (
    <main className="container info-page narrow">
      <span className="eyebrow">GET IN TOUCH</span>
      <h1>We&apos;d love to hear from you.</h1>
      <p>Found a problem with a tool, have an idea for something useful, or want to share feedback? Send QuickKit Support a message using the form below.</p>

      <section className="contact-card" aria-labelledby="contact-form-title">
        <strong id="contact-form-title">Send us a message</strong>
        <form action="https://formsubmit.co/quickkit.contact@gmail.com" method="POST" className="contact-form">
          <input type="hidden" name="_subject" value="New QuickKit Support message" />
          <input type="hidden" name="_template" value="table" />
          <input type="hidden" name="_next" value="https://quickkit-2zpj.netlify.app/contact?sent=1" />
          <input type="text" name="_honey" tabIndex={-1} autoComplete="off" aria-hidden="true" className="contact-honeypot" />
          <label htmlFor="contact-name">Your name</label>
          <input id="contact-name" name="name" type="text" placeholder="Enter your name" required maxLength={100} />
          <label htmlFor="contact-email">Your email</label>
          <input id="contact-email" name="email" type="email" placeholder="you@example.com" required maxLength={254} />
          <label htmlFor="contact-message">Message</label>
          <textarea id="contact-message" name="message" placeholder="How can we help?" required rows={6} maxLength={5000} />
          <button type="submit" className="button button-primary">Send message</button>
          <p className="contact-form-note">Your message and contact details are sent to our email through FormSubmit, a third-party form delivery service. Please do not include passwords, payment details or sensitive documents.</p>
        </form>
      </section>

      <div className="contact-card contact-email-card">
        <strong>Prefer email?</strong>
        <a href={`mailto:${email}`}>{email}</a>
        <p>For general questions, feedback and privacy-related requests.</p>
      </div>
    </main>
  )
}
