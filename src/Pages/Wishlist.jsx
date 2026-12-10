import { Link } from 'react-router-dom'
import Header from '../Components/Header'
import Footer from '../Components/Footer'
import ProductCard from '../Components/ProductCard'
import { useWishlist } from '../context/useWishlist'
import './CSS/StorePages.css'

const Wishlist = () => {
  const { wishlist } = useWishlist()
  return (
    <>
      <Header />
      <main className="store-page">
        <div className="store-heading">
          <div><p className="store-eyebrow">SAVED FOR LATER</p><h1>Your wishlist</h1></div>
          <Link to="/all-gifts">Explore gifts</Link>
        </div>
        {wishlist.length ? (
          <div className="store-product-grid">
            {wishlist.map((gift) => <ProductCard key={gift.id} gift={gift} />)}
          </div>
        ) : (
          <div className="store-empty">
            <span className="store-empty-icon">♡</span>
            <h2>Your wishlist is ready for your favourites</h2>
            <p>Tap the heart on a gift and it will be saved here.</p>
            <Link className="store-primary-button" to="/all-gifts">Discover gifts</Link>
          </div>
        )}
      </main>
      <Footer />
    </>
  )
}

export default Wishlist
