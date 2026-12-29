import { Link } from 'react-router-dom'
import { rupee } from '../shop'

export default function Offers({ products }) {
  const deals = [...products].sort((a, b) => b.off - a.off).slice(0, 8)
  if (deals.length === 0) return null
  return (
    <section className="offers" id="offers" aria-label="Top offers">
      <h2>Top offers right now</h2>
      <div className="track">
        {/* the list is repeated so the loop has no gap */}
        {[...deals, ...deals].map((p, i) => (
          <Link key={i} className="offer" to={`/product/${p.id}`} tabIndex={i < deals.length ? 0 : -1} aria-hidden={i >= deals.length}>
            <img src={p.image} alt="" />
            <span><strong>{p.off}% off</strong>{p.title}<br />{rupee(p.price)}</span>
          </Link>
        ))}
      </div>
    </section>
  )
}
