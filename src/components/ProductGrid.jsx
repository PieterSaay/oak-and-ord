import { AnimatePresence } from 'framer-motion'
import ProductCard from './ProductCard'

export default function ProductGrid({ products, wishlist, onAddToCart, onToggleWishlist }) {
  if (products.length === 0) {
    return (
      <div className="text-center py-24 text-oak-400">
        <p className="font-serif text-2xl mb-2">No products found</p>
        <p className="text-sm">Try a different category</p>
      </div>
    )
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      <AnimatePresence mode="popLayout">
        {products.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            isWishlisted={wishlist.includes(product.id)}
            onAddToCart={onAddToCart}
            onToggleWishlist={onToggleWishlist}
          />
        ))}
      </AnimatePresence>
    </div>
  )
}
