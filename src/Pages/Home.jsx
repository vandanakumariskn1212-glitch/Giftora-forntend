import { Link } from 'react-router-dom'
import { BsCake2 } from 'react-icons/bs'
import { GiNestedHearts } from 'react-icons/gi'
import { IoGiftSharp } from 'react-icons/io5'
import { PiHeartStraightFill } from 'react-icons/pi'
import { RiHeartsFill } from 'react-icons/ri'
import { TbCake } from 'react-icons/tb'
import Header from '../Components/Header'
import Footer from '../Components/Footer'
import ProductCard from '../Components/ProductCard'
import { gifts } from '../data/gifts'
import './CSS/Home.css'

const occasions = [
  { label: 'Birthday', icon: <BsCake2 /> },
  { label: 'Anniversary', icon: <GiNestedHearts /> },
  { label: "Valentine's Day", icon: <PiHeartStraightFill /> },
  { label: 'Friendship', icon: <RiHeartsFill /> },
  { label: 'Corporate', icon: <TbCake /> },
  { label: 'Wedding', icon: <IoGiftSharp /> },
]

const Home = () => (
  <>
    <Header />
    <main>
      <div className="hero-outer">
        <div className="box-left">
          <p>PERSONALIZED GIFTS</p>
          <h1>Make Every Moment</h1>
          <h3>Special</h3>
          <span>Thoughtful gifts for your favourite people.<br />Make it theirs with names, photos and a little love.</span>
          <Link className="home-shop-button" to="/all-gifts">Shop all gifts</Link>
        </div>
      </div>

      <div className="home-occasion-section">
        <div className="home-section-heading">
          <p>FIND THE PERFECT SURPRISE</p>
          <h2>Gifts for every moment</h2>
        </div>
        <div className="home-outer">
          {occasions.map((occasion) => (
            <Link className="feature-card" key={occasion.label} to={`/all-gifts?occasion=${encodeURIComponent(occasion.label)}`}>
              <span className="card">{occasion.icon}</span>
              <p>{occasion.label}</p>
            </Link>
          ))}
        </div>
      </div>

      <div className="productCard-section">
        <div className="home-section-heading">
          <p>MADE TO MAKE THEM SMILE</p>
          <h2>Popular gifts</h2>
        </div>
        <div className="productCard-container">
          {gifts.slice(0, 4).map((gift) => <ProductCard key={gift.id} gift={gift} />)}
        </div>
        <Link className="home-view-all" to="/all-gifts">Browse all gifts <span>→</span></Link>
      </div>

      <div className="home-personalize">
        <div>
          <p>ADD YOUR PERSONAL TOUCH</p>
          <h2>A gift that feels like it was made just for them.</h2>
          <span>Choose a keepsake, add a name or heartfelt note, and we’ll help you make it memorable.</span>
          <Link to="/customize">Create a personalized gift</Link>
        </div>
      </div>

      <div className="prductCard-section">
        <div className="home-section-heading">
          <p>A LITTLE SOMETHING FOR EVERYONE</p>
          <h2>Thoughtful picks</h2>
        </div>
        <div className="productCard-container">
          {gifts.slice(4, 8).map((gift) => <ProductCard key={gift.id} gift={gift} />)}
        </div>
      </div>
    </main>
    <Footer />
  </>
)

export default Home
