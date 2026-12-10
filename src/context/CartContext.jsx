import { useEffect, useMemo, useState } from 'react'
import { CartContext } from './cartState'

const readCart = () => {
  try {
    const savedCart = JSON.parse(localStorage.getItem('giftora-cart') || '[]')
    return Array.isArray(savedCart) ? savedCart : []
  } catch (error) {
    console.error('Unable to read the saved cart.', error)
    return []
  }
}

export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState(readCart)

  useEffect(() => {
    try {
      localStorage.setItem('giftora-cart', JSON.stringify(cartItems))
    } catch (error) {
      console.error('Unable to save the cart.', error)
    }
  }, [cartItems])

  const addToCart = (gift) => {
    setCartItems((items) => {
      const existingItem = items.find((item) => item.id === gift.id)
      if (existingItem) {
        return items.map((item) => item.id === gift.id
          ? { ...item, quantity: Math.min(item.quantity + 1, 50) }
          : item)
      }
      return [...items, { ...gift, quantity: 1 }]
    })
  }

  const updateQuantity = (id, quantity) => {
    setCartItems((items) => items
      .map((item) => item.id === id ? { ...item, quantity: Math.min(quantity, 50) } : item)
      .filter((item) => item.quantity > 0))
  }

  const removeFromCart = (id) => {
    setCartItems((items) => items.filter((item) => item.id !== id))
  }

  const clearCart = () => setCartItems([])

  const value = useMemo(() => ({
    cartItems,
    itemCount: cartItems.reduce((count, item) => count + item.quantity, 0),
    subtotal: cartItems.reduce((total, item) => total + item.price * item.quantity, 0),
    addToCart,
    updateQuantity,
    removeFromCart,
    clearCart,
  }), [cartItems])

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}
