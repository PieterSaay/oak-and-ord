import { motion } from 'framer-motion'
import { categories } from '../data/products'

export default function CategoryFilter({ active, onChange }) {
  return (
    <div className="flex flex-wrap gap-2">
      {categories.map((cat) => (
        <button
          key={cat}
          onClick={() => onChange(cat)}
          className={`relative px-4 py-1.5 rounded-full text-sm font-medium transition-colors ${
            active === cat
              ? 'text-oak-50'
              : 'text-oak-600 hover:text-oak-900 hover:bg-oak-100'
          }`}
        >
          {active === cat && (
            <motion.span
              layoutId="category-pill"
              className="absolute inset-0 rounded-full bg-oak-800"
              style={{ zIndex: -1 }}
              transition={{ type: 'spring', stiffness: 400, damping: 30 }}
            />
          )}
          {cat}
        </button>
      ))}
    </div>
  )
}
