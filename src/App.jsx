import Home from './Pages/Home'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import AllGifts from './Pages/AllGifts';
import Customize from './Pages/Customize';
import AboutUs from './Pages/AboutUs';
import Contact from './Pages/Contact';
import Occasions from './Pages/Occasions';
import Cart from './Pages/Cart';
import Orders from './Pages/Orders';
import { CartProvider } from './context/CartContext';
import Wishlist from './Pages/Wishlist';
import ProductDetails from './Pages/ProductDetails';
import NotFound from './Pages/NotFound';
import { WishlistProvider } from './context/WishlistContext';
import Login from './Pages/Login';
import { AuthProvider } from './context/AuthContext';
import OrderDetails from './Pages/OrderDetails';
import { useEffect } from 'react';
import axios from 'axios';

const App = () => {
  const fetchData = async()=>{
    const res = await axios.get("http://localhost:3000/get")
  }
  useEffect(()=>{
    fetchData();
  },[])
  return (
    <Router>
      <CartProvider>
        <WishlistProvider>
          <AuthProvider>
          <Routes>
            <Route path='/' element={<Home/>}/>
            <Route path='/all-gifts' element={<AllGifts/>}/>
            <Route path='/product/:productId' element={<ProductDetails/>}/>
            <Route path='/customize' element={<Customize/>}/>
            <Route path='/occasions' element={<Occasions/>}/>
            <Route path='/about-us' element={<AboutUs/>}/>
            <Route path='/contact' element={<Contact/>}/>
            <Route path='/cart' element={<Cart/>}/>
            <Route path='/orders' element={<Orders/>}/>
            <Route path='/orders/:orderId' element={<OrderDetails/>}/>
            <Route path='/wishlist' element={<Wishlist/>}/>
            <Route path='/login' element={<Login/>}/>
            <Route path='*' element={<NotFound/>}/>
          </Routes>
          </AuthProvider>
        </WishlistProvider>
      </CartProvider>
    </Router>
  )
}

export default App
