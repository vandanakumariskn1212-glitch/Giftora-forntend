import { Link } from 'react-router-dom'
import './CSS/Footer.css'
import { FaInstagram } from "react-icons/fa";
import { FaLinkedinIn } from "react-icons/fa";
import { FaGithub } from "react-icons/fa";

const Footer = () => {
  return (
    <>
    <div className="footer-header-outer">
        <div className="box-1">
            <img src='logo.png'/>
            <h1>Giftora</h1>
            <p>PERSONALIZED GIFTS</p>
            <span>Make every moment special with gifts
             made just for your loved ones.</span>
             <FaInstagram />
             <FaLinkedinIn />
             <FaGithub />
        </div>
        <div className="box-2">
            <h1>Quick Links</h1>
            <ul>
                <li><Link to="/">Home</Link></li>
                <li><Link to="/all-gifts">Shop All Gifts</Link></li>
                <li><Link to="/occasions">Gift Categories</Link></li>
                <li><Link to="/customize">Customize a Gift</Link></li>
                <li><Link to="/about-us">About Us</Link></li>
            </ul>
        </div>
        <div className="box-3">
            <h1>Need Help?</h1>
            <ul>
                <li><Link to="/contact">Contact us</Link></li>
                <li><Link to="/orders">Track your order</Link></li>
                <li><Link to="/cart">Shipping & checkout</Link></li>
                <li><Link to="/cart">Payment options</Link></li>
            </ul>
        </div>  
        
    </div>
    <hr />
    
    <div className="footer-down-outer">
        <div className="card-left">
            <p>© 2026 Giftora. All rights reserved.</p>
        </div>
        <div className="card-outer"></div>
        <div className="card-right">
            <p>Made with love ♡</p>
        </div>
    </div>

    </>
  )
}

export default Footer
