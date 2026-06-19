import { useState, useMemo } from 'react'
import Header from './components/Header'
import CategoryFilter from './components/CategoryFilter'
import ProductGrid from './components/ProductGrid'
import CartDrawer from './components/CartDrawer'
import { products } from './data/products'

export default function App() {
  const [cartItems, setCartItems] = useState([])
  const [wishlist, setWishlist] = useState([])
  const [isCartOpen, setIsCartOpen] = useState(false)
  const [activeCategory, setActiveCategory] = useState('All')

  const filteredProducts = useMemo(
    () =>
      activeCategory === 'All'
        ? products
        : products.filter((p) => p.category === activeCategory),
    [activeCategory],
  )

  function addToCart(product) {
    setCartItems((prev) => {
      const existing = prev.find((i) => i.id === product.id)
      if (existing) {
        return prev.map((i) => i.id === product.id ? { ...i, qty: i.qty + 1 } : i)
      }
      return [...prev, { ...product, qty: 1 }]
    })
  }

  function updateQty(id, qty) {
    if (qty < 1) {
      removeFromCart(id)
      return
    }
    setCartItems((prev) => prev.map((i) => i.id === id ? { ...i, qty } : i))
  }

  function removeFromCart(id) {
    setCartItems((prev) => prev.filter((i) => i.id !== id))
  }

  function toggleWishlist(id) {
    setWishlist((prev) =>
      prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id],
    )
  }

  const cartCount = cartItems.reduce((sum, i) => sum + i.qty, 0)

  return (
    <div className="min-h-screen">
      <Header
        cartCount={cartCount}
        wishlistCount={wishlist.length}
        onCartOpen={() => setIsCartOpen(true)}
      />

      {/* Hero */}
      <section className="relative bg-oak-900 text-oak-50 overflow-hidden">
        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23C8872E' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }}
        />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-28">
          <p className="text-[#C8872E] text-sm font-semibold tracking-widest uppercase mb-4">
            Handcrafted Furniture
          </p>
          <h1 className="font-serif text-4xl md:text-6xl leading-tight max-w-2xl mb-6">
            Pieces that feel like{' '}
            <em className="not-italic text-oak-300">home</em>
          </h1>
          <p className="text-oak-300 text-lg max-w-xl mb-8 leading-relaxed">
            Every Oak &amp; Ord piece is designed to last a lifetime — honest
            materials, considered craft, and forms that never go out of style.
          </p>
          <a
            href="#shop"
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#C8872E] text-white font-semibold hover:bg-amber-600 transition-colors"
          >
            Shop the Collection
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <line x1="5" y1="12" x2="19" y2="12" /><polyline points="12 5 19 12 12 19" />
            </svg>
          </a>
        </div>
      </section>

      {/* Shop section */}
      <main id="shop" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        {/* Section header + filters */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
          <div>
            <h2 className="font-serif text-3xl text-oak-900">The Collection</h2>
            <p className="text-oak-500 text-sm mt-1">
              {filteredProducts.length} piece{filteredProducts.length !== 1 ? 's' : ''}
            </p>
          </div>
          <CategoryFilter active={activeCategory} onChange={setActiveCategory} />
        </div>

        <ProductGrid
          products={filteredProducts}
          wishlist={wishlist}
          onAddToCart={addToCart}
          onToggleWishlist={toggleWishlist}
        />
      </main>

      {/* Footer */}
      <footer className="border-t border-oak-200 mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-oak-400">
          <div className="flex items-center gap-2">
            <span className="w-6 h-6 rounded bg-oak-800 flex items-center justify-center">
              <span className="font-serif text-oak-50 text-xs leading-none">O</span>
            </span>
            <span className="font-serif text-oak-700">Oak &amp; Ord</span>
          </div>
          <p>© {new Date().getFullYear()} Oak &amp; Ord. Furniture crafted to last.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-oak-700 transition-colors">Privacy</a>
            <a href="#" className="hover:text-oak-700 transition-colors">Terms</a>
            <a href="#" className="hover:text-oak-700 transition-colors">Contact</a>
          </div>
        </div>
      </footer>

      {/* Cart Drawer */}
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        items={cartItems}
        onUpdateQty={updateQty}
        onRemove={removeFromCart}
      />
    </div>
  )
}
