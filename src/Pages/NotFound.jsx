import { Link } from 'react-router-dom'
import Header from '../Components/Header'
import Footer from '../Components/Footer'
import './CSS/StorePages.css'

const NotFound = () => (
  <>
    <Header />
    <main className="store-page">
      <div className="store-empty">
        <span className="store-empty-icon">404</span>
        <h1>This page wandered off</h1>
        <p>Let's help you find a gift instead.</p>
        <Link className="store-primary-button" to="/">Back to Giftora</Link>
      </div>
    </main>
    <Footer />
  </>
)

export default NotFound
