import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useCompare } from '../../hooks/useCompare';

export function CompareBar() {
  const { selectedProducts, count, remove, clear } = useCompare();

  return (
    <AnimatePresence>
      {count > 0 && (
        <motion.div
          initial={{ y: '100%' }}
          animate={{ y: 0 }}
          exit={{ y: '100%' }}
          transition={{ type: 'spring', stiffness: 300, damping: 30 }}
          className="fixed bottom-0 left-0 right-0 z-50 border-t border-stone-200 bg-white/95 backdrop-blur-sm shadow-lg"
        >
          <div className="mx-auto max-w-4xl px-4 py-3 sm:px-6 lg:px-8">
            <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between sm:gap-4">
              <div className="flex flex-1 items-center gap-2 overflow-x-auto">
                {selectedProducts.map((product) => (
                  <span
                    key={product.bla_number}
                    className="inline-flex shrink-0 items-center gap-1 rounded-full bg-violet-100 px-2.5 py-1 text-xs font-medium text-violet-800 sm:gap-1.5 sm:px-3 sm:text-sm"
                  >
                    {product.proprietary_name || product.proper_name}
                    <button
                      type="button"
                      onClick={() => remove(product.bla_number)}
                      className="ml-0.5 rounded-full p-0.5 hover:bg-violet-200 transition-colors"
                      aria-label={`Remove ${product.proprietary_name || product.proper_name}`}
                    >
                      <svg className="h-3 w-3" viewBox="0 0 14 14" fill="none">
                        <path
                          d="M4 4L10 10M10 4L4 10"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                        />
                      </svg>
                    </button>
                  </span>
                ))}
                <span className="shrink-0 text-xs text-stone-400 sm:text-sm">
                  {count}/4
                </span>
              </div>
              <div className="flex shrink-0 items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={clear}
                  className="text-xs text-stone-400 hover:text-stone-600 transition-colors sm:text-sm"
                >
                  Clear all
                </button>
                {count >= 2 ? (
                  <Link
                    to="/compare"
                    className="rounded-lg bg-violet-600 px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-violet-700 sm:px-4 sm:py-2 sm:text-sm"
                  >
                    Compare ({count})
                  </Link>
                ) : (
                  <span className="rounded-lg bg-stone-200 px-3 py-1.5 text-xs font-semibold text-stone-400 cursor-not-allowed sm:px-4 sm:py-2 sm:text-sm">
                    Compare ({count})
                  </span>
                )}
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
