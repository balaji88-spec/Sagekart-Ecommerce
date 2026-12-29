import { Link, useParams } from 'react-router-dom'
import useFetch from '../useFetch'
import ProductCard from '../components/ProductCard'
import Price from '../components/Price'
import { label } from '../shop'
import { useCart } from '../context/CartContext'

export default function ProductDetails() {
  const { id } = useParams()
  const { data: product, loading, error } = useFetch(`/products/${id}`)
  const { addToCart, saved, toggleSaved } = useCart()
  const all = useFetch('/products?limit=0')

  if (loading) return <p role="status">Loading product…</p>
  if (error || !product.id) return <p role="alert">Product not found or failed to load. <Link to="/">Back to products</Link></p>

  const related = (all.data || []).filter((p) => p.category === product.category && p.id !== product.id).slice(0, 4)

  return (
    <>
    <div className="details">
      <img src={product.image} alt={product.title} />
      <div>
        <Link to="/">Back to products</Link>
        <h1>{product.title}</h1>
        <p>{product.brand && `${product.brand}, `}{label(product.category)}, ★ {product.rating.rate} ({product.rating.count} reviews)</p>
        <p>{product.description}</p>
        <Price product={product} />
        <p>{product.stock > 10 ? 'In stock' : product.stock > 0 ? `Only ${product.stock} left` : 'Out of stock'}</p>
        <p className="muted">Free delivery on orders over ₹999.</p>
        <div className="actions">
          <button disabled={product.stock === 0} onClick={() => addToCart(product)}>Add to cart</button>
          <button className="plain" onClick={() => toggleSaved(product)}>
            {saved.some((p) => p.id === product.id) ? 'Remove from wishlist' : 'Add to wishlist'}
          </button>
        </div>
      </div>
    </div>
    {related.length > 0 && <h2>You may also like</h2>}
    <div className="grid">{related.map((p) => <ProductCard key={p.id} product={p} />)}</div>
    </>
  )
}
