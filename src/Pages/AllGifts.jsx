import { useMemo, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import Header from '../Components/Header'
import Footer from '../Components/Footer'
import { useCart } from '../context/useCart'
import { useWishlist } from '../context/useWishlist'
import { gifts } from '../data/gifts'
import './CSS/AllGifts.css'
import { FaGift, FaHeart, FaHome, FaKey, FaRegHeart, FaRegImage, FaStar, FaTshirt } from 'react-icons/fa'
import { IoCartOutline } from 'react-icons/io5'
import { MdCelebration } from 'react-icons/md'

const categories = [
  { name: 'All Gifts', icon: <FaGift /> },
  { name: 'Customized Mugs', icon: <FaGift /> },
  { name: 'Photo Frames', icon: <FaRegImage /> },
  { name: 'Teddy Bears', icon: <MdCelebration /> },
  { name: 'Gift Hampers', icon: <FaGift /> },
  { name: 'Keychains', icon: <FaKey /> },
  { name: 'Home Decor', icon: <FaHome /> },
  { name: 'Personalized T-shirts', icon: <FaTshirt /> },
]

const occasions = ['Birthday', 'Anniversary', "Valentine's Day", 'Friendship', 'Corporate', 'Wedding']
const priceRanges = [
  { label: 'Under ₹500', value: 'under500' },
  { label: '₹500 - ₹1,000', value: '500to1000' },
  { label: '₹1,000 - ₹2,000', value: '1000to2000' },
  { label: 'Above ₹2,000', value: 'above2000' },
]

const AllGifts = () => {
  const [searchParams] = useSearchParams()
  const requestedCategory = searchParams.get('category')
  const [selectedCategory, setSelectedCategory] = useState(
    categories.some((category) => category.name === requestedCategory) ? requestedCategory : 'All Gifts',
  )
  const [selectedOccasions, setSelectedOccasions] = useState([])
  const [selectedPrice, setSelectedPrice] = useState('')
  const [sortBy, setSortBy] = useState('Popular')
  const [addedGift, setAddedGift] = useState(null)
  const { addToCart } = useCart()
  const { toggleWishlist, isWishlisted } = useWishlist()

  const searchTerm = searchParams.get('q')?.trim().toLowerCase() || ''
  const selectedOccasion = searchParams.get('occasion')
  const filteredGifts = useMemo(() => gifts.filter((gift) => {
    const categoryMatches = selectedCategory === 'All Gifts' || gift.category === selectedCategory
    const occasionMatches = (!selectedOccasion || gift.occasions.includes(selectedOccasion))
      && (selectedOccasions.length === 0 || selectedOccasions.some((occasion) => gift.occasions.includes(occasion)))
    const searchMatches = !searchTerm || `${gift.name} ${gift.category} ${gift.occasions.join(' ')}`.toLowerCase().includes(searchTerm)
    let priceMatches = true
    if (selectedPrice === 'under500') priceMatches = gift.price < 500
    if (selectedPrice === '500to1000') priceMatches = gift.price >= 500 && gift.price <= 1000
    if (selectedPrice === '1000to2000') priceMatches = gift.price > 1000 && gift.price <= 2000
    if (selectedPrice === 'above2000') priceMatches = gift.price > 2000
    return categoryMatches && occasionMatches && priceMatches && searchMatches
  }), [selectedCategory, selectedOccasions, selectedPrice, selectedOccasion, searchTerm])

  const sortedGifts = [...filteredGifts]
  if (sortBy === 'Price: Low to High') sortedGifts.sort((a, b) => a.price - b.price)
  if (sortBy === 'Price: High to Low') sortedGifts.sort((a, b) => b.price - a.price)
  if (sortBy === 'Top Rated') sortedGifts.sort((a, b) => b.rating - a.rating)

  const toggleOccasion = (occasion) => {
    setSelectedOccasions((selected) => selected.includes(occasion)
      ? selected.filter((item) => item !== occasion)
      : [...selected, occasion])
  }

  const addGift = (gift) => {
    addToCart(gift)
    setAddedGift(gift.id)
    window.setTimeout(() => setAddedGift(null), 1400)
  }

  return (
    <>
      <Header />
      <main className="all-gifts-page">
        <aside className="all-gifts-sidebar">
          <h2>Categories</h2>
          <div className="gift-category-list">
            {categories.map((category) => (
              <button
                className={selectedCategory === category.name ? 'gift-category active' : 'gift-category'}
                key={category.name}
                onClick={() => {
                  setSelectedCategory(category.name)
                  setSelectedOccasions([])
                  setSelectedPrice('')
                }}
              >
                {category.icon}
                <span>{category.name}</span>
              </button>
            ))}
          </div>

          <div className="gift-filter-group">
            <h2>Occasion</h2>
            {occasions.map((occasion) => (
              <label className="gift-filter-option" key={occasion}>
                <input
                  type="checkbox"
                  checked={selectedOccasions.includes(occasion)}
                  onChange={() => toggleOccasion(occasion)}
                />
                <span>{occasion}</span>
              </label>
            ))}
          </div>

          <div className="gift-filter-group">
            <h2>Price Range</h2>
            {priceRanges.map((range) => (
              <label className="gift-filter-option" key={range.value}>
                <input
                  type="radio"
                  name="gift-price"
                  checked={selectedPrice === range.value}
                  onChange={() => setSelectedPrice(range.value)}
                />
                <span>{range.label}</span>
              </label>
            ))}
            {selectedPrice && (
              <button className="clear-price-filter" onClick={() => setSelectedPrice('')}>
                Clear price filter
              </button>
            )}
          </div>
        </aside>

        <div className="all-gifts-content">
          <div className="all-gifts-heading">
            <div>
              <h1>{searchTerm ? `Search: ${searchParams.get('q')}` : selectedOccasion ? `${selectedOccasion} Gifts` : selectedCategory}</h1>
              <p>{sortedGifts.length ? `Showing ${sortedGifts.length} thoughtful gifts` : 'Showing 0 products'}</p>
            </div>
            <label className="gift-sort">
              <span>Sort by:</span>
              <select value={sortBy} onChange={(event) => setSortBy(event.target.value)}>
                <option>Popular</option>
                <option>Price: Low to High</option>
                <option>Price: High to Low</option>
                <option>Top Rated</option>
              </select>
            </label>
          </div>

          {sortedGifts.length ? (
            <div className="all-gifts-grid">
              {sortedGifts.map((gift) => (
                <div className="all-gift-card" key={gift.id}>
                  <div className="all-gift-image">
                    <img src={gift.image} alt={gift.name} />
                    <button
                      className={isWishlisted(gift.id) ? 'gift-heart liked' : 'gift-heart'}
                      aria-label={isWishlisted(gift.id) ? 'Remove from wishlist' : 'Add to wishlist'}
                      onClick={() => toggleWishlist(gift)}
                    >
                      {isWishlisted(gift.id) ? <FaHeart /> : <FaRegHeart />}
                    </button>
                    <button className="gift-cart" type="button" aria-label={`Add ${gift.name} to cart`} onClick={() => addGift(gift)}>
                      <IoCartOutline />
                    </button>
                  </div>
                  <div className="all-gift-details">
                    <h3><Link className="all-gift-product-link" to={`/product/${gift.id}`}>{gift.name}</Link></h3>
                    <p className="all-gift-price">₹ {gift.price.toLocaleString('en-IN')}</p>
                    <div className="all-gift-rating">
                      <span aria-label={`${gift.rating} out of 5 stars`}>
                        {[1, 2, 3, 4, 5].map((star) => (
                          <FaStar key={star} className={star <= Math.round(gift.rating) ? 'filled-star' : ''} />
                        ))}
                      </span>
                      <small>{gift.rating} ({gift.reviews})</small>
                    </div>
                    <p className="gift-added-message" aria-live="polite">
                      {addedGift === gift.id ? 'Added to cart' : ''}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="no-gifts-message">
              <h2>No gifts found</h2>
              <p>Try changing your filters to see more gifts.</p>
            </div>
          )}
        </div>
      </main>
      <Footer />
    </>
  )
}

export default AllGifts
