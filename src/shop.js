export const USD_TO_INR = 93 // approximate rate, December 2026
export const FREE_DELIVERY = 999

export const rupee = (n) =>
  new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(n)

export const GROUPS = {
  Electronics: ['smartphones', 'laptops', 'tablets', 'mobile-accessories', 'audio'],
  Appliances: ['appliances'],
  Fashion: ['mens-shirts', 'mens-shoes', 'mens-watches', 'tops', 'womens-bags', 'womens-dresses', 'womens-jewellery', 'womens-shoes', 'womens-watches', 'sunglasses', 'bags'],
  'Home and kitchen': ['furniture', 'home-decoration', 'kitchen-accessories'],
  Books: ['books'],
  Toys: ['toys'],
  Sports: ['sports-accessories'],
}

export const HIDDEN = ['beauty', 'fragrances', 'skin-care', 'groceries', 'motorcycle', 'vehicle']

export const label = (c) => c.replace('mens-', "men's ").replace('womens-', "women's ").replace(/-/g, ' ').replace(/^./, (l) => l.toUpperCase())

// turn a DummyJSON product into the shape the app uses
export function toProduct(p) {
  const price = Math.round(p.price * USD_TO_INR)
  const off = Math.round(p.discountPercentage || 0)
  return {
    id: p.id, title: p.title, description: p.description, category: p.category, brand: p.brand, stock: p.stock,
    image: p.thumbnail, price, off, mrp: Math.round(price / (1 - off / 100)),
    rating: { rate: p.rating, count: p.reviews?.length || 0 },
  }
}
