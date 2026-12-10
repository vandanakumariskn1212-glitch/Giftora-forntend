import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { FaHeart, FaRegHeart, FaStar } from 'react-icons/fa'
import { IoCartOutline } from 'react-icons/io5'
import Header from '../Components/Header'
import Footer from '../Components/Footer'
import { useCart } from '../context/useCart'
import { useWishlist } from '../context/useWishlist'
import { gifts } from '../data/gifts'
import './CSS/StorePages.css'

const ProductDetails = () => {
  const { productId } = useParams()
  const gift = gifts.find((item) => String(item.id) === productId)
  const { addToCart } = useCart()
  const { toggleWishlist, isWishlisted } = useWishlist()
  const [added, setAdded] = useState(false)

  if (!gift) {
    return (
      <>
        <Header />
        <main className="store-page"><div className="store-empty"><h1>We couldn't find that gift</h1><Link to="/all-gifts">Browse all gifts</Link></div></main>
        <Footer />
      </>
    )
  }

  const addGift = () => {
    addToCart(gift)
    setAdded(true)
  }

  return (
    <>
      <Header />
      <main className="store-page">
        <p className="store-breadcrumb"><Link to="/">Home</Link> / <Link to="/all-gifts">All gifts</Link> / {gift.name}</p>
        <div className="product-detail">
          <div className="product-detail-image"><img src={gift.image} alt={gift.name} /></div>
          <div className="product-detail-info">
            <p className="store-eyebrow">{gift.category}</p>
            <h1>{gift.name}</h1>
            <p className="detail-rating"><FaStar /> {gift.rating} <span>({gift.reviews} happy customers)</span></p>
            <p className="detail-price">₹ {gift.price.toLocaleString('en-IN')}</p>
            <p className="detail-description">A thoughtful keepsake, made to bring a little extra joy to their special day. Carefully packed and ready to make someone smile.</p>
            <div className="detail-tags">
              {gift.occasions.map((occasion) => <span key={occasion}>{occasion}</span>)}
            </div>
            <div className="product-detail-actions">
              <button className="store-primary-button" type="button" onClick={addGift}><IoCartOutline /> Add to cart</button>
              <button className="store-secondary-button" onClick={() => toggleWishlist(gift)}>
                {isWishlisted(gift.id) ? <FaHeart /> : <FaRegHeart />}
                {isWishlisted(gift.id) ? 'Saved' : 'Save for later'}
              </button>
            </div>
            {added && <p className="store-success" role="status">{gift.name} added to your cart. <Link to="/cart">View cart</Link></p>}
            <div className="product-promises"><span>♡ Thoughtfully packed</span><span>↗ Easy, secure checkout</span><span>♧ Delivery across India</span></div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}

export default ProductDetails
