import { Link } from 'react-router-dom'
import Header from '../Components/Header'
import Footer from '../Components/Footer'
import './CSS/StorePages.css'

const occasions = [
  { name: 'Birthday', image: '/d.jpeg', note: 'Make their day feel like theirs.' },
  { name: 'Anniversary', image: '/b.jpeg', note: 'Celebrate the memories you share.' },
  { name: "Valentine's Day", image: '/a.jpeg', note: 'A little reminder that you care.' },
  { name: 'Friendship', image: '/e.jpeg', note: 'For your favourite person to laugh with.' },
  { name: 'Corporate', image: '/d.jpeg', note: 'A thoughtful thank-you for your team.' },
  { name: 'Wedding', image: '/b.jpeg', note: 'Keepsakes for a beautiful new chapter.' },
]

const categories = [
  { name: 'Customized Mugs', image: '/a.jpeg' },
  { name: 'Photo Frames', image: '/b.jpeg' },
  { name: 'Teddy Bears', image: '/c.jpeg' },
  { name: 'Gift Hampers', image: '/d.jpeg' },
  { name: 'Keychains', image: '/e.jpeg' },
  { name: 'Home Decor', image: '/himg.jpeg' },
]

const Occasions = () => (
  <>
    <Header />
    <main className="store-page">
      <div className="store-heading">
        <div><p className="store-eyebrow">CELEBRATE THEIR WAY</p><h1>Shop by occasion</h1></div>
      </div>
      <div className="occasion-grid">
        {occasions.map((occasion) => (
          <Link className="occasion-card" to={`/all-gifts?occasion=${encodeURIComponent(occasion.name)}`} key={occasion.name}>
            <img src={occasion.image} alt="" />
            <div><h2>{occasion.name}</h2><p>{occasion.note}</p><span>Find a gift →</span></div>
          </Link>
        ))}
      </div>
      <div className="store-heading category-heading"><div><p className="store-eyebrow">PICK A FAVOURITE</p><h2>Browse gift categories</h2></div></div>
      <div className="category-grid">
        {categories.map((category) => (
          <Link className="category-tile" key={category.name} to={`/all-gifts?category=${encodeURIComponent(category.name)}`}>
            <img src={category.image} alt="" /><span>{category.name}</span>
          </Link>
        ))}
      </div>
    </main>
    <Footer />
  </>
)

export default Occasions
