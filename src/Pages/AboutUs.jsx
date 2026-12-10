import { Link } from 'react-router-dom'
import Header from '../Components/Header'
import Footer from '../Components/Footer'
import './CSS/StorePages.css'

const AboutUs = () => (
  <>
    <Header />
    <main className="store-page">
      <div className="brand-story">
        <p className="store-eyebrow">A LITTLE ABOUT US</p>
        <h1>Small gifts. Big feelings.</h1>
        <p>Giftora is for all the moments when you want someone to know you were thinking of them. We bring together keepsakes, thoughtful hampers and personal touches to make gifting feel a little more meaningful.</p>
        <p>From the first idea to the final note tucked inside, our goal is simple: help you celebrate your people with something that feels like them.</p>
        <Link className="store-primary-button" to="/all-gifts">Find your gift</Link>
      </div>
      <div className="brand-values">
        <div><span>♡</span><h2>Made personal</h2><p>Add a name, a memory or a message that only they will understand.</p></div>
        <div><span>✿</span><h2>Chosen with care</h2><p>Thoughtful picks for birthdays, anniversaries and all the little in-between days.</p></div>
        <div><span>♧</span><h2>Simple to send</h2><p>Choose a gift, add delivery details and keep track of your order in one place.</p></div>
      </div>
    </main>
    <Footer />
  </>
)

export default AboutUs
