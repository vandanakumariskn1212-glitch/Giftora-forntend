import { useState } from 'react'
import { Link } from 'react-router-dom'
import { FaLock, FaMinus, FaPlus, FaTrashAlt } from 'react-icons/fa'
import Header from '../Components/Header'
import Footer from '../Components/Footer'
import { useCart } from '../context/useCart'
import './CSS/Cart.css'

const formatPrice = (amount) => `₹ ${amount.toLocaleString('en-IN')}`

const Cart = () => {
  const { cartItems, itemCount, subtotal, updateQuantity, removeFromCart, clearCart } = useCart()
  const [paymentMethod, setPaymentMethod] = useState('cod')
  const shipping = subtotal === 0 || subtotal >= 999 ? 0 : 49
  const total = subtotal + shipping

  return (
    <>
      <Header />
      <main className="checkout-page">
        <div className="checkout-heading">
          <div>
            <p className="checkout-eyebrow">YOUR GIFTORA BAG</p>
            <h1>Shopping cart</h1>
          </div>
          <Link to="/orders" className="orders-shortcut">View your orders</Link>
        </div>

        {!cartItems.length ? (
          <div className="empty-cart">
            <div className="empty-cart-icon">♡</div>
            <h2>Your cart is waiting for a little joy</h2>
            <p>Find a thoughtful gift for someone special.</p>
            <Link className="checkout-primary-button" to="/all-gifts">Explore all gifts</Link>
          </div>
        ) : (
          <div className="checkout-layout">
            <div className="checkout-main-column">
              <div className="cart-panel">
                <div className="checkout-section-heading">
                  <h2>Your items <span>({itemCount})</span></h2>
                  <button className="text-button" onClick={clearCart}>Clear cart</button>
                </div>
                <div className="cart-items-list">
                  {cartItems.map((item) => (
                    <div className="cart-item" key={item.id}>
                      <img src={item.image} alt={item.name} />
                      <div className="cart-item-info">
                        <h3>{item.name}</h3>
                        <p>{item.category}</p>
                        <button className="remove-item-button" onClick={() => removeFromCart(item.id)}>
                          <FaTrashAlt /> Remove
                        </button>
                      </div>
                      <div className="cart-item-actions">
                        <div className="quantity-control" aria-label={`Quantity of ${item.name}`}>
                          <button aria-label="Decrease quantity" onClick={() => updateQuantity(item.id, item.quantity - 1)}>
                            <FaMinus />
                          </button>
                          <span>{item.quantity}</span>
                          <button aria-label="Increase quantity" onClick={() => updateQuantity(item.id, item.quantity + 1)}>
                            <FaPlus />
                          </button>
                        </div>
                        <strong>{formatPrice(item.price * item.quantity)}</strong>
                      </div>
                    </div>
                  ))}
                </div>
                <Link className="continue-shopping" to="/all-gifts">← Continue shopping</Link>
              </div>

              <form className="cart-panel delivery-form" onSubmit={(event) => event.preventDefault()}>
                <div className="checkout-section-heading">
                  <h2>Delivery details</h2>
                  <span>Required to deliver your gift</span>
                </div>
                <div className="delivery-fields">
                  <label>
                    Full name
                    <input name="name" type="text" autoComplete="name" placeholder="Your full name" required />
                  </label>
                  <label>
                    Email address
                    <input name="email" type="email" autoComplete="email" placeholder="you@example.com" required />
                  </label>
                  <label>
                    Phone number
                    <input name="phone" type="tel" autoComplete="tel" inputMode="numeric" pattern="[0-9]{10}" maxLength="10" placeholder="10-digit mobile number" title="Enter a 10-digit mobile number" required />
                  </label>
                  <label className="delivery-field-wide">
                    Delivery address
                    <textarea name="address" autoComplete="street-address" placeholder="House / flat, street and area" rows="3" required />
                  </label>
                  <label>
                    City
                    <input name="city" type="text" autoComplete="address-level2" placeholder="City" required />
                  </label>
                  <label>
                    PIN code
                    <input name="postalCode" type="text" autoComplete="postal-code" inputMode="numeric" pattern="[0-9]{6}" maxLength="6" placeholder="6-digit PIN code" title="Enter a 6-digit PIN code" required />
                  </label>
                </div>

                <div className="payment-method-section">
                  <div className="checkout-section-heading">
                    <h2>Payment method</h2>
                    <span>Choose how you would like to pay</span>
                  </div>
                  <label className={paymentMethod === 'cod' ? 'payment-option selected' : 'payment-option'}>
                    <input type="radio" name="paymentMethod" value="cod" checked={paymentMethod === 'cod'} onChange={() => setPaymentMethod('cod')} />
                    <span><strong>Cash on delivery</strong><small>Pay when your gift arrives</small></span>
                  </label>
                  <label className={paymentMethod === 'razorpay' ? 'payment-option selected' : 'payment-option'}>
                    <input type="radio" name="paymentMethod" value="razorpay" checked={paymentMethod === 'razorpay'} onChange={() => setPaymentMethod('razorpay')} />
                    <span><strong>Pay online with Razorpay</strong><small>UPI, cards, netbanking and wallets in secure checkout</small></span>
                  </label>
                </div>
                <p className="order-unavailable-note" role="status">Order placement is currently unavailable.</p>
                <button className="checkout-primary-button place-order-button" type="submit" disabled>
                  <FaLock /> {paymentMethod === 'razorpay' ? `Pay securely · ${formatPrice(total)}` : `Place order · ${formatPrice(total)}`}
                </button>
              </form>
            </div>

            <aside className="cart-panel order-summary">
              <h2>Order summary</h2>
              <div><span>Subtotal</span><strong>{formatPrice(subtotal)}</strong></div>
              <div><span>Delivery</span><strong>{shipping ? formatPrice(shipping) : 'Free'}</strong></div>
              <p className="shipping-note">{subtotal >= 999 ? 'Your order qualifies for free delivery.' : `Add ${formatPrice(999 - subtotal)} more for free delivery.`}</p>
              <div className="summary-total"><span>Total</span><strong>{formatPrice(total)}</strong></div>
              <p className="secure-checkout-note"><FaLock /> Order placement is currently unavailable.</p>
            </aside>
          </div>
        )}
      </main>
      <Footer />
    </>
  )
}

export default Cart
