import { useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { FaBoxOpen, FaCheckCircle, FaLock, FaShoppingBag } from 'react-icons/fa'
import Header from '../Components/Header'
import Footer from '../Components/Footer'
import { useCart } from '../context/useCart'
import './CSS/Cart.css'

const formatPrice = (amount) => `₹ ${amount.toLocaleString('en-IN')}`

const readOrder = (orderId) => {
  try {
    const orders = JSON.parse(localStorage.getItem('giftora-orders') || '[]')
    if (!Array.isArray(orders)) throw new Error('Saved order history is not in the expected format.')
    return { order: orders.find((item) => item.id === orderId) || null, error: '' }
  } catch (error) {
    console.error('Unable to load order details.', error)
    return { order: null, error: 'Order details could not be loaded from this browser.' }
  }
}

const OrderDetails = () => {
  const { orderId } = useParams()
  const [savedState] = useState(() => readOrder(orderId))
  const { order, error } = savedState
  const { addToCart } = useCart()
  const navigate = useNavigate()

  const buyAgain = () => {
    order.items.forEach((item) => {
      for (let quantity = 0; quantity < item.quantity; quantity += 1) {
        addToCart(item)
      }
    })
    navigate('/cart')
  }
  return (
    <>
      <Header />
      <main className="checkout-page order-details-page">
        <div className="checkout-heading">
          <div>
            <p className="checkout-eyebrow">ORDER DETAILS</p>
            <h1>{order ? order.id : 'Order not found'}</h1>
          </div>
          <Link to="/orders" className="orders-shortcut">← All orders</Link>
        </div>

        {error ? (
          <div className="empty-cart"><h2>We could not load this order</h2><p>{error}</p></div>
        ) : !order ? (
          <div className="empty-cart">
            <div className="empty-cart-icon"><FaBoxOpen /></div>
            <h2>We couldn't find that order</h2>
            <p>It may not be saved in this browser.</p>
            <Link className="checkout-primary-button" to="/orders">Go to your orders</Link>
          </div>
        ) : (
          <>
            <div className="order-success-banner">
              <FaCheckCircle />
              <span>Your order is confirmed. We have saved it in this browser.</span>
            </div>
            <div className="order-details-grid">
              <div className="order-details-main">
                <div className="cart-panel order-detail-panel">
                  <div className="order-detail-title">
                    <span className="orders-count-icon"><FaBoxOpen /></span>
                    <div><h2>Order progress</h2><p>Placed {new Date(order.createdAt).toLocaleString('en-IN', { dateStyle: 'long', timeStyle: 'short' })}</p></div>
                    <span className="order-status"><FaCheckCircle /> {order.status || 'Order confirmed'}</span>
                  </div>
                  <div className="order-detail-progress">
                    <div className="detail-progress-step complete"><span><FaCheckCircle /></span><div><strong>Order placed</strong><small>Your order details have been received.</small></div></div>
                    <div className="detail-progress-step current"><span>2</span><div><strong>Order confirmed</strong><small>Your order is confirmed in this storefront.</small></div></div>
                    <div className="detail-progress-step pending"><span>3</span><div><strong>Shipping updates</strong><small>Live carrier tracking is not connected.</small></div></div>
                  </div>
                  <p className="tracking-disclaimer">This demo stores orders in your browser. It does not have a live fulfilment or courier tracking connection.</p>
                </div>

                <div className="cart-panel order-detail-panel">
                  <div className="checkout-section-heading"><h2>Items in this order</h2><span>{order.items.reduce((count, item) => count + item.quantity, 0)} gifts</span></div>
                  <div className="order-detail-products">
                    {order.items.map((item) => (
                      <div className="order-detail-product" key={item.id}>
                        <img src={item.image} alt={item.name} />
                        <div><strong>{item.name}</strong><span>{item.category}</span><span>Quantity: {item.quantity}</span>{item.customization && <em>Personal note: {item.customization}</em>}</div>
                        <strong>{formatPrice(item.price * item.quantity)}</strong>
                      </div>
                    ))}
                  </div>
                  <button className="order-reorder-button" type="button" onClick={buyAgain}><FaShoppingBag /> Buy these gifts again</button>
                </div>
              </div>

              <div className="order-details-side">
                <div className="cart-panel order-detail-panel">
                  <h2>Payment summary</h2>
                  <div className="order-money-row"><span>Items subtotal</span><strong>{formatPrice(order.subtotal)}</strong></div>
                  <div className="order-money-row"><span>Delivery</span><strong>{order.shipping ? formatPrice(order.shipping) : 'Free'}</strong></div>
                  <div className="order-money-row order-total-row"><span>Total paid / due</span><strong>{formatPrice(order.total)}</strong></div>
                  <p className="order-payment-state"><FaLock /> {order.paymentMethod === 'cod' ? 'Cash on delivery · Pay when your order arrives.' : `Razorpay · ${order.paymentStatus}`}</p>
                  {order.paymentId && <p className="order-payment-reference">Payment reference: {order.paymentId}</p>}
                </div>
                <div className="cart-panel order-detail-panel">
                  <h2>Delivering to</h2>
                  <div className="order-address">
                    <strong>{order.customer.name}</strong>
                    <span>{order.customer.address}</span>
                    <span>{order.customer.city}, {order.customer.postalCode}</span>
                    <span>{order.customer.phone}</span>
                    <span>{order.customer.email}</span>
                  </div>
                </div>
              </div>
            </div>
          </>
        )}
      </main>
      <Footer />
    </>
  )
}

export default OrderDetails
