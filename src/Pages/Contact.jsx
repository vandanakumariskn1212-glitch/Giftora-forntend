import { useState } from 'react'
import Header from '../Components/Header'
import Footer from '../Components/Footer'
import './CSS/StorePages.css'

const Contact = () => {
  const [submitted, setSubmitted] = useState(false)
  const [error, setError] = useState('')

  const saveInquiry = (event) => {
    event.preventDefault()
    const formData = new FormData(event.currentTarget)
    const inquiry = {
      name: formData.get('name'),
      email: formData.get('email'),
      subject: formData.get('subject'),
      message: formData.get('message'),
      createdAt: new Date().toISOString(),
    }

    try {
      const inquiries = JSON.parse(localStorage.getItem('giftora-inquiries') || '[]')
      if (!Array.isArray(inquiries)) throw new Error('Saved inquiries are not in the expected format.')
      localStorage.setItem('giftora-inquiries', JSON.stringify([inquiry, ...inquiries]))
      event.currentTarget.reset()
      setSubmitted(true)
      setError('')
    } catch (saveError) {
      console.error('Unable to save contact inquiry.', saveError)
      setError('We could not save your message in this browser. Please try again.')
    }
  }

  return (
    <>
      <Header />
      <main className="store-page">
        <div className="store-heading">
          <div><p className="store-eyebrow">WE'RE HERE TO HELP</p><h1>Get in touch</h1></div>
        </div>
        <div className="contact-layout">
          <div className="contact-intro">
            <h2>Questions about a gift or an order?</h2>
            <p>Send us a note and tell us how we can help. For order updates, you can also visit the My Orders page from the header.</p>
            <div><strong>Giftora support</strong><span>Use the message form and include your order number if you have one.</span></div>
            <p className="demo-note">This website is running as a local demo, so contact messages are saved only in this browser and are not sent to a support inbox.</p>
          </div>
          <form className="customize-form contact-form" onSubmit={saveInquiry}>
            <label>Your name<input name="name" autoComplete="name" required /></label>
            <label>Email address<input name="email" type="email" autoComplete="email" required /></label>
            <label>What can we help with?<select name="subject"><option>Order question</option><option>Personalized gift</option><option>Delivery</option><option>Something else</option></select></label>
            <label>Your message<textarea name="message" rows="5" maxLength="1000" required /></label>
            <button className="store-primary-button" type="submit">Send message</button>
            {submitted && <p className="store-success" role="status">Message saved in this browser demo.</p>}
            {error && <p className="checkout-error" role="alert">{error}</p>}
          </form>
        </div>
      </main>
      <Footer />
    </>
  )
}

export default Contact
