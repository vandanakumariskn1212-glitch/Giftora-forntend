import './CSS/Header.css'
import { useState } from 'react';
import { useNavigate, useSearchParams, Link, NavLink } from 'react-router-dom';
import { IoSearch } from "react-icons/io5";
import { FaRegHeart } from "react-icons/fa";
import { FaShoppingCart } from "react-icons/fa";
import { useCart } from '../context/useCart';
import { useWishlist } from '../context/useWishlist';
import { useAuth } from '../context/useAuth';

const Header = () => {
  const { itemCount } = useCart()
  const { wishlist } = useWishlist()
  const { user } = useAuth()
  const [searchParams] = useSearchParams()
  const [searchTerm, setSearchTerm] = useState(searchParams.get('q') || '')
  const navigate = useNavigate()

  const submitSearch = (event) => {
    event.preventDefault()
    const query = searchTerm.trim()
    navigate(query ? `/all-gifts?q=${encodeURIComponent(query)}` : '/all-gifts')
  }

  return (
    <header className="site-header">
    <div className="header-outer">
        <Link className="logo" to="/">
            <img src='logo.png' alt="Giftora"/>
            <h1>Giftora</h1>
            <span>Personalized Gifts, For Special Moments</span>
        </Link>
        <div className="search-outer">
            <form className="search-icon-1" onSubmit={submitSearch}>
                <input aria-label="Search gifts" type="search" value={searchTerm} onChange={(event) => setSearchTerm(event.target.value)} placeholder="Search gifts..." />
                <button type="submit" aria-label="Search"><IoSearch /></button>
            </form>
        </div>
        <Link className="icon-1 wishlist-header-link" to="/wishlist" aria-label={`Wishlist, ${wishlist.length} items`}>
            <FaRegHeart />
            {wishlist.length > 0 && <span className="cart-count">{wishlist.length}</span>}
        </Link>
        <Link className="icon-2 cart-header-link" to="/cart" aria-label={`Shopping cart, ${itemCount} items`}>
            <FaShoppingCart />
            {itemCount > 0 && <span className="cart-count">{itemCount}</span>}
        </Link>
        <div className="text-outer">
            <Link to="/login">{user ? `Hi, ${user.name.split(' ')[0]}` : 'Login / Register'}</Link>
        </div>
    </div>
    <hr />
    <div className="navbar-header-outer">
        <nav className='nav-Link'>
        <ul>
            <li><NavLink to="/">Home</NavLink></li>
            <li><NavLink to="/all-gifts">AllGIfts</NavLink></li>
            <li><NavLink to="/occasions">Occasions</NavLink></li>
            <li><NavLink to="/orders">My Orders</NavLink></li>
            <li><NavLink to="/customize">Customize</NavLink></li>
            <li><NavLink to="/about-us">About Us</NavLink></li>
            <li><NavLink to="/contact">Contact</NavLink></li>
        </ul>
        </nav>
    </div>
    </header>
  )
}

export default Header
