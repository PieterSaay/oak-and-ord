import { motion, AnimatePresence } from 'framer-motion'

export default function CartDrawer({ isOpen, onClose, items, onUpdateQty, onRemove }) {
  const subtotal = items.reduce((sum, item) => sum + item.price * item.qty, 0)
  const itemCount = items.reduce((sum, item) => sum + item.qty, 0)

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            key="backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={onClose}
            className="fixed inset-0 z-50 bg-oak-900/40 backdrop-blur-sm"
          />

          {/* Drawer */}
          <motion.aside
            key="drawer"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 340, damping: 38 }}
            className="fixed top-0 right-0 z-50 h-full w-full max-w-md bg-oak-50 shadow-2xl flex flex-col"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-6 py-5 border-b border-oak-200">
              <div>
                <h2 className="font-serif text-xl text-oak-900">Your Cart</h2>
                <p className="text-sm text-oak-500 mt-0.5">
                  {itemCount === 0 ? 'Empty' : `${itemCount} item${itemCount !== 1 ? 's' : ''}`}
                </p>
              </div>
              <button
                onClick={onClose}
                aria-label="Close cart"
                className="w-9 h-9 flex items-center justify-center rounded-full hover:bg-oak-100 transition-colors text-oak-600"
              >
                <CloseIcon />
              </button>
            </div>

            {/* Items */}
            <div className="flex-1 overflow-y-auto px-6 py-4 scrollbar-hide">
              {items.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-full gap-4 text-oak-400">
                  <EmptyBagIcon />
                  <div className="text-center">
                    <p className="font-serif text-lg">Nothing here yet</p>
                    <p className="text-sm mt-1">Add something beautiful to your cart.</p>
                  </div>
                  <button
                    onClick={onClose}
                    className="mt-2 px-6 py-2.5 rounded-full bg-oak-800 text-oak-50 text-sm font-medium hover:bg-oak-700 transition-colors"
                  >
                    Continue Shopping
                  </button>
                </div>
              ) : (
                <AnimatePresence initial={false}>
                  {items.map((item) => (
                    <motion.div
                      key={item.id}
                      layout
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.2 }}
                      className="overflow-hidden"
                    >
                      <div className="flex gap-4 py-4 border-b border-oak-100 last:border-0">
                        {/* Thumb */}
                        <div className="w-20 h-20 rounded-xl overflow-hidden bg-oak-100 flex-shrink-0">
                          <img
                            src={item.image}
                            alt={item.name}
                            className="w-full h-full object-cover"
                          />
                        </div>

                        {/* Details */}
                        <div className="flex-1 min-w-0">
                          <p className="font-medium text-oak-900 text-sm leading-snug truncate">
                            {item.name}
                          </p>
                          <p className="text-oak-500 text-xs mt-0.5">{item.category}</p>

                          <div className="flex items-center justify-between mt-2">
                            {/* Qty controls */}
                            <div className="flex items-center gap-1 bg-oak-100 rounded-full px-1 py-0.5">
                              <button
                                onClick={() => onUpdateQty(item.id, item.qty - 1)}
                                className="w-6 h-6 rounded-full flex items-center justify-center hover:bg-oak-200 transition-colors text-oak-700 font-bold text-base leading-none"
                              >
                                −
                              </button>
                              <span className="w-5 text-center text-sm font-medium text-oak-900">
                                {item.qty}
                              </span>
                              <button
                                onClick={() => onUpdateQty(item.id, item.qty + 1)}
                                className="w-6 h-6 rounded-full flex items-center justify-center hover:bg-oak-200 transition-colors text-oak-700 font-bold text-base leading-none"
                              >
                                +
                              </button>
                            </div>

                            <div className="flex items-center gap-2">
                              <span className="font-semibold text-sm text-oak-900">
                                ${(item.price * item.qty).toLocaleString()}
                              </span>
                              <button
                                onClick={() => onRemove(item.id)}
                                aria-label="Remove item"
                                className="w-6 h-6 flex items-center justify-center text-oak-400 hover:text-rose-500 transition-colors"
                              >
                                <TrashIcon />
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </AnimatePresence>
              )}
            </div>

            {/* Footer */}
            {items.length > 0 && (
              <div className="px-6 py-5 border-t border-oak-200 bg-white">
                <div className="flex justify-between text-sm text-oak-600 mb-1">
                  <span>Subtotal</span>
                  <span className="font-semibold text-oak-900 text-base">
                    ${subtotal.toLocaleString()}
                  </span>
                </div>
                <p className="text-xs text-oak-400 mb-4">Shipping & taxes calculated at checkout</p>
                <motion.button
                  whileTap={{ scale: 0.98 }}
                  className="w-full py-3.5 rounded-full bg-oak-800 text-oak-50 font-semibold hover:bg-oak-700 transition-colors"
                >
                  Checkout — ${subtotal.toLocaleString()}
                </motion.button>
                <button
                  onClick={onClose}
                  className="w-full mt-2 py-2.5 text-sm text-oak-500 hover:text-oak-800 transition-colors"
                >
                  Continue Shopping
                </button>
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  )
}

function CloseIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
      <line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" />
    </svg>
  )
}

function TrashIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="3 6 5 6 21 6" /><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" />
      <path d="M10 11v6" /><path d="M14 11v6" /><path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2" />
    </svg>
  )
}

function EmptyBagIcon() {
  return (
    <svg width="56" height="56" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round">
      <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
      <line x1="3" y1="6" x2="21" y2="6" />
      <path d="M16 10a4 4 0 0 1-8 0" />
    </svg>
  )
}
