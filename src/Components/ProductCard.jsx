import { Link } from 'react-router-dom'
import { FaHeart, FaRegHeart, FaStar } from 'react-icons/fa'
import { IoCartOutline } from 'react-icons/io5'
import { useCart } from '../context/useCart'
import { useWishlist } from '../context/useWishlist'
import './CSS/ProductCard.css'

const ProductCard = ({ gift }) => {
  const { addToCart } = useCart()
  const { toggleWishlist, isWishlisted } = useWishlist()

  return (
    <div className="productCard-outer">
      <div className="productCard-card-1">
        <Link to={`/product/${gift.id}`} aria-label={`View ${gift.name}`}>
          <img src={gift.image} alt={gift.name} />
        </Link>
        <button
          className={isWishlisted(gift.id) ? 'product-card-wishlist active' : 'product-card-wishlist'}
          aria-label={isWishlisted(gift.id) ? 'Remove from wishlist' : 'Add to wishlist'}
          onClick={() => toggleWishlist(gift)}
        >
          {isWishlisted(gift.id) ? <FaHeart /> : <FaRegHeart />}
        </button>
      </div>
      <div className="productCard-card-2">
        <Link className="product-card-title" to={`/product/${gift.id}`}>{gift.name}</Link>
        <p className="product-card-price">₹ {gift.price.toLocaleString('en-IN')}</p>
        <p className="product-card-rating"><FaStar /> {gift.rating} <span>({gift.reviews})</span></p>
        <button className="product-card-add" type="button" onClick={() => addToCart(gift)}>
          <IoCartOutline /> Add to cart
        </button>
      </div>
    </div>
  )
}

export default ProductCard
