import { useEffect, useMemo, useState } from 'react'
import { WishlistContext } from './wishlistState'

const readWishlist = () => {
  try {
    const wishlist = JSON.parse(localStorage.getItem('giftora-wishlist') || '[]')
    return Array.isArray(wishlist) ? wishlist : []
  } catch (error) {
    console.error('Unable to read the saved wishlist.', error)
    return []
  }
}

export const WishlistProvider = ({ children }) => {
  const [wishlist, setWishlist] = useState(readWishlist)

  useEffect(() => {
    try {
      localStorage.setItem('giftora-wishlist', JSON.stringify(wishlist))
    } catch (error) {
      console.error('Unable to save the wishlist.', error)
    }
  }, [wishlist])

  const toggleWishlist = (gift) => {
    setWishlist((items) => items.some((item) => item.id === gift.id)
      ? items.filter((item) => item.id !== gift.id)
      : [...items, gift])
  }

  const value = useMemo(() => ({
    wishlist,
    toggleWishlist,
    isWishlisted: (id) => wishlist.some((item) => item.id === id),
  }), [wishlist])

  return <WishlistContext.Provider value={value}>{children}</WishlistContext.Provider>
}
