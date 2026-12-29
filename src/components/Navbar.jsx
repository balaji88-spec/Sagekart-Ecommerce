import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext'

export default function Navbar() {
  const { count, saved } = useCart()
  const [theme, setTheme] = useState(() => localStorage.getItem('theme') || 'light')

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    localStorage.setItem('theme', theme)
  }, [theme])

  return (
    <nav>
      <Link to="/" className="logo">Sagekart</Link>
      <Link to="/">Shop</Link>
      <Link to="/saved">Wishlist ({saved.length})</Link>
      <Link to="/cart">Cart <span className="badge">{count}</span></Link>
      <button className="plain" onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}>
        {theme === 'light' ? 'Dark mode' : 'Light mode'}
      </button>
    </nav>
  )
}
