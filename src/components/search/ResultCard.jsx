import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Badge } from '../ui/Badge';
import { DosageIcons } from '../product/DosageIcons';
import { formatDate } from '../../utils/formatters';
import { useCompare } from '../../hooks/useCompare';

function getBadgeType(product) {
  if (product.is_interchangeable) return 'interchangeable';
  if (product.is_biosimilar) return 'biosimilar';
  return 'reference';
}

/**
 * @param {{ product: import('../../data/products.json')[number] }} props
 */
function ProductRow({ product }) {
  const { toggle, isSelected, isFull } = useCompare();
  const selected = isSelected(product.bla_number);

  return (
    <div className="flex items-center gap-2 rounded-lg px-2 py-2.5 transition-colors hover:bg-violet-50 sm:px-3">
      <Link
        to={`/product/${product.bla_number}`}
        className="min-w-0 flex-1 flex items-center gap-3 sm:gap-4"
      >
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
            <span className="font-medium text-stone-900 text-sm sm:text-base">
              {product.proprietary_name || product.proper_name}
            </span>
            <Badge type={getBadgeType(product)} />
          </div>
          <p className="mt-0.5 text-xs text-stone-500 sm:text-sm">
            {product.proper_name}
            <span className="mx-1 sm:mx-1.5">&middot;</span>
            <span className="font-mono">BLA {product.bla_number}</span>
            {product.approval_date && (
              <span className="hidden sm:inline">
                <span className="mx-1.5">&middot;</span>
                <span>Approved {formatDate(product.approval_date)}</span>
              </span>
            )}
          </p>
        </div>
        <div className="hidden shrink-0 items-center gap-2 sm:flex">
          <DosageIcons dosageForm={product.dosage_form} />
        </div>
        <svg
          className="h-4 w-4 shrink-0 text-stone-300 hidden sm:block"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={2}
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M8.25 4.5l7.5 7.5-7.5 7.5"
          />
        </svg>
      </Link>
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          toggle(product.bla_number);
        }}
        disabled={!selected && isFull}
        className={`shrink-0 rounded-md px-2 py-1 text-xs font-medium transition-colors sm:px-2.5 ${
          selected
            ? 'bg-violet-100 text-violet-700 hover:bg-violet-200'
            : isFull
              ? 'bg-stone-100 text-stone-400 cursor-not-allowed'
              : 'bg-stone-100 text-stone-600 hover:bg-violet-100 hover:text-violet-700'
        }`}
        aria-label={selected ? 'Remove from compare' : 'Add to compare'}
      >
        <span className="sm:hidden">{selected ? '−' : '+'}</span>
        <span className="hidden sm:inline">
          {selected ? '- Compare' : '+ Compare'}
        </span>
      </button>
    </div>
  );
}

/**
 * @param {{ coreName: string, products: Array<import('../../data/products.json')[number]> }} props
 */
export function ResultCard({ coreName, products }) {
  const reference = products.find((p) => p.is_reference_product);

  return (
    <motion.div
      whileHover={{ y: -2, boxShadow: '0 4px 12px rgba(0,0,0,0.08)' }}
      transition={{ type: 'spring', stiffness: 400, damping: 25 }}
      className="overflow-hidden rounded-xl border border-stone-200 bg-white shadow-sm"
    >
      <div className="border-l-4 border-l-violet-400 px-3 py-3 sm:px-5 sm:py-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="text-lg font-semibold capitalize text-violet-900">
            {coreName}
          </h3>
          <span className="text-sm text-stone-400">
            {products.length} product{products.length !== 1 ? 's' : ''}
          </span>
        </div>
        {reference && (
          <p className="mt-1 text-sm text-stone-500">
            {reference.applicant}
            {reference.route && (
              <>
                <span className="mx-1.5">&middot;</span>
                {reference.route}
              </>
            )}
          </p>
        )}
      </div>
      <div className="divide-y divide-stone-100 px-2 pb-2">
        {products.map((product) => (
          <ProductRow key={product.bla_number} product={product} />
        ))}
      </div>
    </motion.div>
  );
}
