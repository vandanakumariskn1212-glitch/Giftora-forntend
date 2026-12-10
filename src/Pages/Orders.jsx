import { useMemo, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { FaCheckCircle, FaBoxOpen, FaSearch } from 'react-icons/fa'
import Header from '../Components/Header'
import Footer from '../Components/Footer'
import './CSS/Cart.css'

const formatPrice = (amount) => `₹ ${amount.toLocaleString('en-IN')}`

const Orders = () => {
  const [savedState] = useState(() => {
    try {
      const savedOrders = JSON.parse(localStorage.getItem('giftora-orders') || '[]')
      if (!Array.isArray(savedOrders)) {
        throw new Error('Saved order history is not in the expected format.')
      }
      return { orders: savedOrders, error: '' }
    } catch (error) {
      console.error('Unable to read order history.', error)
      return { orders: [], error: 'Your order history could not be loaded from this browser.' }
    }
  })
  const location = useLocation()
  const { orders, error: loadError } = savedState
  const [search, setSearch] = useState('')
  const visibleOrders = useMemo(() => {
    const query = search.trim().toLowerCase()
    if (!query) return orders
    return orders.filter((order) => (
      `${order.id} ${order.customer?.name || ''} ${order.customer?.email || ''} ${order.status || ''}`
        .toLowerCase()
        .includes(query)
    ))
  }, [orders, search])

  return (
    <>
      <Header />
      <main className="checkout-page orders-page">
        {location.state?.newOrderId && (
          <div className="order-success-banner" role="status">
            <FaCheckCircle />
            <span>Your order is confirmed. Order number: <strong>{location.state.newOrderId}</strong></span>
          </div>
        )}
        <div className="checkout-heading">
          <div>
            <p className="checkout-eyebrow">GIFTORA</p>
            <h1>Your orders</h1>
          </div>
          <Link to="/all-gifts" className="orders-shortcut">Continue shopping</Link>
        </div>

        {orders.length > 0 && !loadError && (
          <div className="orders-tools">
            <div className="orders-count-card">
              <span className="orders-count-icon"><FaBoxOpen /></span>
              <span><strong>{orders.length}</strong><small>{orders.length === 1 ? 'order placed' : 'orders placed'}</small></span>
            </div>
            <label className="orders-search">
              <FaSearch />
              <input
                aria-label="Search orders"
                type="search"
                placeholder="Search by order number or name"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
              />
            </label>
          </div>
        )}

        {loadError ? (
          <div className="empty-cart"><h2>We could not load your orders</h2><p>{loadError}</p></div>
        ) : visibleOrders.length ? (
          <div className="orders-list">
            {visibleOrders.map((order) => (
              <div className="cart-panel order-card" key={order.id}>
                <div className="order-card-heading">
                  <div>
                    <p className="order-label">ORDER NUMBER</p>
                    <h2>{order.id}</h2>
                  </div>
                  <span className="order-status"><FaCheckCircle /> {order.status || 'Order confirmed'}</span>
                </div>
                <p className="order-date">Placed {new Date(order.createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })}</p>
                <div className="order-progress" aria-label="Order progress">
                  <div className="order-progress-step complete"><span><FaCheckCircle /></span><div><strong>Order placed</strong><small>{new Date(order.createdAt).toLocaleDateString('en-IN')}</small></div></div>
                  <div className="order-progress-line" />
                  <div className="order-progress-step current"><span>2</span><div><strong>Confirmed</strong><small>Giftora received your order</small></div></div>
                  <div className="order-progress-line pending" />
                  <div className="order-progress-step pending"><span>3</span><div><strong>Delivery updates</strong><small>Live tracking not connected</small></div></div>
                </div>
                <div className="order-products">
                  {order.items.map((item) => (
                    <div className="order-product" key={item.id}>
                      <img src={item.image} alt={item.name} />
                      <span>{item.name} <small>× {item.quantity}</small>{item.customization && <small className="order-customization">{item.customization}</small>}</span>
                      <strong>{formatPrice(item.price * item.quantity)}</strong>
                    </div>
                  ))}
                </div>
                <div className="order-card-bottom">
                  <span>{order.paymentMethod === 'cod' ? 'Cash on delivery' : 'Razorpay secure online payment'} — {order.paymentStatus}</span>
                  <strong>Total {formatPrice(order.total)}</strong>
                </div>
                <div className="order-delivery-panel">
                  <span className="order-delivery-icon"><FaBoxOpen /></span>
                  <div>
                    <strong>Delivery address</strong>
                    <p>{order.customer.name} · {order.customer.phone}</p>
                    <p>{order.customer.address}, {order.customer.city}, {order.customer.postalCode}</p>
                  </div>
                </div>
                <div className="order-card-actions">
                  <Link className="order-detail-button" to={`/orders/${encodeURIComponent(order.id)}`}>View order details</Link>
                  <span>Order ID: {order.id}</span>
                </div>
              </div>
            ))}
          </div>
        ) : orders.length > 0 ? (
          <div className="empty-cart">
            <div className="empty-cart-icon"><FaSearch /></div>
            <h2>No matching orders</h2>
            <p>Try searching with another order number or name.</p>
            <button className="order-clear-search" onClick={() => setSearch('')}>Clear search</button>
          </div>
        ) : (
          <div className="empty-cart">
            <div className="empty-cart-icon"><FaBoxOpen /></div>
            <h2>No orders yet</h2>
            <p>Once you place an order, you can find its details here.</p>
            <Link className="checkout-primary-button" to="/all-gifts">Find a thoughtful gift</Link>
          </div>
        )}
      </main>
      <Footer />
    </>
  )
}

export default Orders
