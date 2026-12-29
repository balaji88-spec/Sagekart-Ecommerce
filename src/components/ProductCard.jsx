import { Link } from 'react-router-dom'
import Price from './Price'
import { useCart } from '../context/CartContext'

export default function ProductCard({ product }) {
  const { addToCart, saved, toggleSaved } = useCart()
  const isSaved = saved.some((p) => p.id === product.id)
  return (
    <article className="card">
      <Link to={`/product/${product.id}`}>
        <img src={product.image} alt={product.title} />
        <h2>{product.title}</h2>
      </Link>
      <button className="heart" aria-pressed={isSaved} aria-label={`Save ${product.title}`} onClick={() => toggleSaved(product)}>
        {isSaved ? '♥' : '♡'}
      </button>
      <p className="muted">★ {product.rating.rate} ({product.rating.count})</p>
      <Price product={product} />
      <button onClick={() => addToCart(product)}>Add to cart</button>
    </article>
  )
}
