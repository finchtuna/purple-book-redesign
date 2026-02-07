import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Badge } from '../ui/Badge';

function getBadgeType(product) {
  if (product.is_interchangeable) return 'interchangeable';
  if (product.is_biosimilar) return 'biosimilar';
  return 'reference';
}

/**
 * @param {{
 *   coreName: string,
 *   products: Array<import('../../data/products.json')[number]>,
 *   currentBla: string
 * }} props
 */
export function BiosimilarGroup({ coreName, products, currentBla }) {
  const related = products
    .filter((p) => p.bla_number !== currentBla)
    .sort((a, b) => {
      if (a.is_reference_product && !b.is_reference_product) return -1;
      if (!a.is_reference_product && b.is_reference_product) return 1;
      if (a.is_interchangeable && !b.is_interchangeable) return 1;
      if (!a.is_interchangeable && b.is_interchangeable) return -1;
      const nameA = a.proprietary_name || a.proper_name || '';
      const nameB = b.proprietary_name || b.proper_name || '';
      return nameA.localeCompare(nameB);
    });

  if (related.length === 0) return null;

  return (
    <motion.div
      whileHover={{ y: -2, boxShadow: '0 4px 12px rgba(0,0,0,0.08)' }}
      transition={{ type: 'spring', stiffness: 400, damping: 25 }}
      className="overflow-hidden rounded-xl border border-stone-200 bg-white shadow-sm"
    >
      <div className="border-l-4 border-l-violet-400 px-5 py-4">
        <h3 className="text-lg font-semibold capitalize text-violet-900">
          Related {coreName} Products
        </h3>
        <p className="mt-1 text-sm text-stone-500">
          {related.length} other product{related.length !== 1 ? 's' : ''} in
          this group
        </p>
      </div>
      <div className="divide-y divide-stone-100 px-2 pb-2">
        {related.map((product) => (
          <Link
            key={product.bla_number}
            to={`/product/${product.bla_number}`}
            className="flex items-center gap-4 rounded-lg px-3 py-2.5 transition-colors hover:bg-violet-50"
          >
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-medium text-stone-900">
                  {product.proprietary_name || product.proper_name}
                </span>
                <Badge type={getBadgeType(product)} />
              </div>
              <p className="mt-0.5 text-sm text-stone-500">
                <span className="font-mono text-xs">
                  BLA {product.bla_number}
                </span>
                <span className="mx-1.5">&middot;</span>
                {product.applicant}
              </p>
            </div>
            <svg
              className="h-4 w-4 shrink-0 text-stone-300"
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
        ))}
      </div>
    </motion.div>
  );
}
