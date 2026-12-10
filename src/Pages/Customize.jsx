import { useState } from 'react'
import { Link } from 'react-router-dom'
import Header from '../Components/Header'
import Footer from '../Components/Footer'
import { useCart } from '../context/useCart'
import { gifts } from '../data/gifts'
import './CSS/StorePages.css'

const Customize = () => {
  const [giftId, setGiftId] = useState(String(gifts[0].id))
  const [message, setMessage] = useState('')
  const [confirmation, setConfirmation] = useState(false)
  const { addToCart } = useCart()
  const selectedGift = gifts.find((gift) => String(gift.id) === giftId) || gifts[0]

  const addPersonalizedGift = (event) => {
    event.preventDefault()
    addToCart({
      ...selectedGift,
      id: `custom-${Date.now()}`,
      productId: selectedGift.id,
      isPersonalized: true,
      name: `${selectedGift.name} · Personalized`,
      price: selectedGift.price + 99,
      customization: message.trim(),
    })
    setConfirmation(true)
  }

  return (
    <>
      <Header />
      <main className="store-page">
        <div className="store-heading">
          <div><p className="store-eyebrow">MADE ESPECIALLY FOR THEM</p><h1>Customize a gift</h1></div>
        </div>
        <div className="customize-layout">
          <form className="customize-form" onSubmit={addPersonalizedGift}>
            <h2>Make it personal</h2>
            <p>Choose a keepsake and add a short note. Personalization adds ₹99 to the gift price.</p>
            <label>
              Choose a gift
              <select value={giftId} onChange={(event) => { setGiftId(event.target.value); setConfirmation(false) }}>
                {gifts.map((gift) => <option key={gift.id} value={gift.id}>{gift.name} — ₹{gift.price.toLocaleString('en-IN')}</option>)}
              </select>
            </label>
            <label>
              Your name or message
              <textarea value={message} onChange={(event) => { setMessage(event.target.value); setConfirmation(false) }} maxLength={80} rows="4" placeholder="For you, with love..." required />
              <small>{message.length}/80 characters</small>
            </label>
            <button className="store-primary-button" type="submit">Add personalized gift · ₹{(selectedGift.price + 99).toLocaleString('en-IN')}</button>
            {confirmation && <p className="store-success" role="status">Personalized gift added to your cart. <Link to="/cart">View cart</Link></p>}
          </form>
          <aside className="customize-preview">
            <img src={selectedGift.image} alt={selectedGift.name} />
            <div><span>YOUR GIFT</span><h2>{selectedGift.name}</h2><p>{message.trim() || 'Your special message will appear here'}</p><strong>₹{(selectedGift.price + 99).toLocaleString('en-IN')}</strong></div>
          </aside>
        </div>
      </main>
      <Footer />
    </>
  )
}

export default Customize
