import { Link } from 'react-router-dom'
import ProductCard from '../components/ProductCard'
import { useCart } from '../context/CartContext'

export default function Saved() {
  const { saved } = useCart()
  return (
    <>
      <h1>Your wishlist</h1>
      {saved.length === 0 && <div className="empty"><p>Your wishlist is empty. Tap a heart on any product.</p><Link to="/">Browse products</Link></div>}
      <div className="grid">{saved.map((p) => <ProductCard key={p.id} product={p} />)}</div>
    </>
  )
}
