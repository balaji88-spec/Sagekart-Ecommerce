import { useState } from 'react'
import useFetch from '../useFetch'
import ProductCard from '../components/ProductCard'
import Offers from '../components/Offers'
import { GROUPS, label, rupee } from '../shop'

const SORTS = {
  low: (a, b) => a.price - b.price,
  high: (a, b) => b.price - a.price,
  rating: (a, b) => b.rating.rate - a.rating.rate,
  off: (a, b) => b.off - a.off,
}

export default function Home() {
  const [filter, setFilter] = useState({ group: '', category: '', search: '', sort: '', minRating: 0, maxPrice: 0 })
  const [limit, setLimit] = useState(24)
  const { data, loading, error } = useFetch('/products?limit=0')
  const { group, category, search, sort, minRating, maxPrice } = filter
  const top = 100000 // slider ceiling; at the ceiling there is no price limit
  const update = (changes) => { setFilter({ ...filter, ...changes }); setLimit(24) }

  const visible = (data || []).filter((p) =>
    (!group || GROUPS[group].includes(p.category)) &&
    (!category || p.category === category) &&
    p.title.toLowerCase().includes(search.toLowerCase()) &&
    p.rating.rate >= minRating &&
    (!maxPrice || p.price <= maxPrice)
  )
  if (sort) visible.sort(SORTS[sort])

  return (
    <>
      <header className="hero">
        <h1>Everyday things, fairly priced</h1>
        <p>Mobiles, appliances, fashion, books, toys and more. Free delivery over ₹999.</p>
        <a href="#offers">See today’s offers</a>
      </header>
      {data && <Offers products={data} />}
      <div className="filters">
        {['', ...Object.keys(GROUPS)].map((g) => (
          <button key={g} className={group === g ? '' : 'plain'} aria-pressed={group === g} onClick={() => update({ group: g, category: '' })}>{g || 'All'}</button>
        ))}
      </div>
      <div className="filters">
        <input aria-label="Search products" placeholder="Search products" value={search} onChange={(e) => update({ search: e.target.value })} />
        {group && GROUPS[group].length > 1 && (
          <select aria-label="Subcategory" value={category} onChange={(e) => update({ category: e.target.value })}>
            <option value="">All in {group}</option>
            {GROUPS[group].map((c) => <option key={c} value={c}>{label(c)}</option>)}
          </select>
        )}
        <select aria-label="Sort" value={sort} onChange={(e) => update({ sort: e.target.value })}>
          <option value="">Default order</option>
          <option value="low">Price: low to high</option>
          <option value="high">Price: high to low</option>
          <option value="rating">Top rated</option>
          <option value="off">Biggest discount</option>
        </select>
        <select aria-label="Minimum rating" value={minRating} onChange={(e) => update({ minRating: Number(e.target.value) })}>
          <option value={0}>Any rating</option>
          <option value={3}>3 stars and up</option>
          <option value={4}>4 stars and up</option>
        </select>
        <label className="range">
          Max price: {maxPrice ? rupee(maxPrice) : 'any'}
          <input type="range" min="500" max={top} step="500" value={maxPrice || top} onChange={(e) => update({ maxPrice: Number(e.target.value) === top ? 0 : Number(e.target.value) })} />
        </label>
      </div>
      {loading && <p role="status">Loading products…</p>}
      {error && <p role="alert">{error}</p>}
      {data && <p className="muted">{visible.length} products</p>}
      {data && visible.length === 0 && (
        <div className="empty">
          <h2>No products match these filters</h2>
          <button onClick={() => update({ group: '', category: '', search: '', sort: '', minRating: 0, maxPrice: 0 })}>Clear filters</button>
        </div>
      )}
      <div className="grid">{visible.slice(0, limit).map((p) => <ProductCard key={p.id} product={p} />)}</div>
      {visible.length > limit && <p><button onClick={() => setLimit(limit + 24)}>Show more</button></p>}
    </>
  )
}
