import { createContext, useContext, useEffect, useState } from 'react'

const CartContext = createContext()
export const useCart = () => useContext(CartContext)

function load(key) {
  try {
    return JSON.parse(localStorage.getItem(key)) || []
  } catch {
    return []
  }
}

export function CartProvider({ children }) {
  const [items, setItems] = useState(() => load('cart-inr'))
  const [saved, setSaved] = useState(() => load('saved-inr'))
  const [toast, setToast] = useState('')

  useEffect(() => {
    localStorage.setItem('saved-inr', JSON.stringify(saved))
  }, [saved])

  useEffect(() => {
    if (!toast) return
    const timer = setTimeout(() => setToast(''), 2000)
    return () => clearTimeout(timer)
  }, [toast])

  const toggleSaved = (product) =>
    setSaved((prev) =>
      prev.some((p) => p.id === product.id) ? prev.filter((p) => p.id !== product.id) : [...prev, product]
    )

  useEffect(() => {
    localStorage.setItem('cart-inr', JSON.stringify(items))
  }, [items])

  const addToCart = (product) => {
    setToast('Added to cart')
    setItems((prev) =>
      prev.some((i) => i.id === product.id)
        ? prev.map((i) => (i.id === product.id ? { ...i, qty: i.qty + 1 } : i))
        : [...prev, { ...product, qty: 1 }]
    )
  }

  const changeQty = (id, step) =>
    setItems((prev) =>
      prev.map((i) => (i.id === id ? { ...i, qty: Math.max(1, i.qty + step) } : i))
    )

  const removeItem = (id) => setItems((prev) => prev.filter((i) => i.id !== id))

  const clearCart = () => setItems([])

  const count = items.reduce((sum, i) => sum + i.qty, 0)
  const total = items.reduce((sum, i) => sum + i.price * i.qty, 0)

  return (
    <CartContext.Provider value={{ items, addToCart, changeQty, removeItem, clearCart, count, total, saved, toggleSaved }}>
      {children}
      <div className="toast" role="status">{toast}</div>
    </CartContext.Provider>
  )
}
