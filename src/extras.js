// Made-up sample products for departments DummyJSON does not cover. Pictures are emoji placeholders.
const rows = [
  ['appliances', '📺', '43-inch 4K Smart TV', 24999],
  ['appliances', '🧊', '253 L Double Door Refrigerator', 26490],
  ['appliances', '🧺', '7 kg Front Load Washing Machine', 28990],
  ['appliances', '❄️', '1.5 Ton Inverter Split AC', 35990],
  ['appliances', '🌀', 'Ceiling Fan 1200 mm', 1799],
  ['audio', '🎧', 'Wireless Noise Cancelling Headphones', 4999],
  ['audio', '🔊', 'Portable Bluetooth Speaker', 1499],
  ['audio', '⌚', 'Fitness Smartwatch', 2499],
  ['books', '📘', 'Python Programming for Beginners', 449],
  ['books', '📗', 'General Knowledge Yearbook', 299],
  ['books', '📙', 'Children’s Story Collection', 350],
  ['toys', '🧸', 'Soft Teddy Bear', 599],
  ['toys', '🧩', 'Building Blocks Set, 120 Pieces', 899],
  ['toys', '🚗', 'Remote Control Car', 1299],
  ['bags', '🎒', 'Laptop Backpack 30 L', 1199],
  ['bags', '🧳', 'Cabin Trolley Suitcase', 2799],
]

const picture = (emoji) =>
  `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><text x="50" y="72" font-size="62" text-anchor="middle">${emoji}</text></svg>`)}`

export const EXTRAS = rows.map(([category, emoji, title, price], i) => ({
  id: 1001 + i, title, category, price, image: picture(emoji),
  description: `${title}. Sample listing for this demo store.`,
  off: 20, mrp: Math.round(price / 0.8), stock: 25, rating: { rate: 4 + (i % 8) / 10, count: 40 + i * 7 },
}))
