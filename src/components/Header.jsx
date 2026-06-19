import { motion } from 'framer-motion'

export default function Header({ cartCount, wishlistCount, onCartOpen }) {
  return (
    <header className="sticky top-0 z-40 bg-oak-50/90 backdrop-blur-md border-b border-oak-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        {/* Logo */}
        <a href="#" className="flex items-center gap-2.5">
          <span className="w-8 h-8 rounded-md bg-oak-800 flex items-center justify-center">
            <span className="font-serif text-oak-50 text-base leading-none">O</span>
          </span>
          <span className="font-serif text-xl text-oak-900 tracking-tight">
            Oak &amp; Ord
          </span>
        </a>

        {/* Nav */}
        <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-oak-600">
          <a href="#shop" className="hover:text-oak-900 transition-colors">Shop</a>
          <a href="#shop" className="hover:text-oak-900 transition-colors">Collections</a>
          <a href="#shop" className="hover:text-oak-900 transition-colors">About</a>
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-3">
          {/* Wishlist icon */}
          <div className="relative hidden sm:block">
            <button
              aria-label="Wishlist"
              className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-oak-100 transition-colors text-oak-700"
            >
              <HeartIcon />
            </button>
            {wishlistCount > 0 && (
              <motion.span
                key={wishlistCount}
                initial={{ scale: 0.6, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="absolute -top-0.5 -right-0.5 w-4 h-4 rounded-full bg-rose-500 text-white text-[10px] font-semibold flex items-center justify-center"
              >
                {wishlistCount}
              </motion.span>
            )}
          </div>

          {/* Cart button */}
          <div className="relative">
            <motion.button
              whileTap={{ scale: 0.95 }}
              onClick={onCartOpen}
              aria-label="Open cart"
              className="flex items-center gap-2 px-4 py-2 rounded-full bg-oak-800 text-oak-50 text-sm font-medium hover:bg-oak-700 transition-colors"
            >
              <BagIcon />
              <span>Cart</span>
              {cartCount > 0 && (
                <motion.span
                  key={cartCount}
                  initial={{ scale: 0.6 }}
                  animate={{ scale: 1 }}
                  className="w-5 h-5 rounded-full bg-[#C8872E] text-white text-[11px] font-bold flex items-center justify-center"
                >
                  {cartCount}
                </motion.span>
              )}
            </motion.button>
          </div>
        </div>
      </div>
    </header>
  )
}

function HeartIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
    </svg>
  )
}

function BagIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
      <line x1="3" y1="6" x2="21" y2="6" />
      <path d="M16 10a4 4 0 0 1-8 0" />
    </svg>
  )
}
