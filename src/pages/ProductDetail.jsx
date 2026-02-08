import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { canonicalProducts, productsByBla } from '../data/products';
import { Badge } from '../components/ui/Badge';
import { Tooltip } from '../components/ui/Tooltip';
import { EmptyState } from '../components/ui/EmptyState';
import { BiosimilarGroup } from '../components/product/BiosimilarGroup';
import { useCompare } from '../hooks/useCompare';
import { InterchangeabilityIndicator } from '../components/ui/InterchangeabilityIndicator';
import { formatDate, getBadgeType } from '../utils/formatters';

/**
 * @param {{ label: string, children: import('react').ReactNode }} props
 */
function DetailField({ label, children }) {
  if (!children) return null;
  return (
    <div>
      <dt className="text-sm font-medium text-stone-500">{label}</dt>
      <dd className="mt-0.5 text-stone-900">{children}</dd>
    </div>
  );
}

export default function ProductDetail() {
  const { bla } = useParams();
  const { toggle, isSelected, isFull } = useCompare();
  const product = productsByBla.get(bla);

  const relatedProducts = product
    ? canonicalProducts.filter(
        (p) =>
          p.core_name === product.core_name ||
          p.proper_name === product.proper_name,
      )
    : [];

  const referenceProduct =
    product && product.reference_product_bla
      ? productsByBla.get(product.reference_product_bla)
      : null;

  if (!product) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.25, ease: 'easeOut' }}
        className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8"
      >
        <EmptyState
          title="Product not found"
          message={`No product with BLA ${bla} was found in the database.`}
        />
        <div className="text-center mt-4">
          <Link
            to="/search"
            className="text-violet-600 hover:text-violet-800 font-medium transition-colors"
          >
            Back to search
          </Link>
        </div>
      </motion.div>
    );
  }

  const selected = isSelected(bla);
  const coreName = product.core_name || product.proper_name;

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25, ease: 'easeOut' }}
      className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8"
    >
      <nav className="mb-6 text-sm text-stone-500">
        <Link to="/search" className="hover:text-violet-600 transition-colors">
          Search
        </Link>
        <span className="mx-2">/</span>
        <span className="text-stone-900">
          {product.proprietary_name || product.proper_name}
        </span>
      </nav>

      <div className="overflow-hidden rounded-xl border border-stone-200 bg-white shadow-sm">
        <div className="border-l-4 border-l-violet-400 px-4 py-4 sm:px-6 sm:py-5">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <div className="flex flex-wrap items-center gap-3">
                <h1 className="text-xl font-bold text-violet-900 sm:text-2xl">
                  {product.proprietary_name || product.proper_name}
                </h1>
                <Badge type={getBadgeType(product)} />
              </div>
              {product.proper_name && (
                <p className="mt-1 text-stone-500">{product.proper_name}</p>
              )}
            </div>
            <button
              type="button"
              onClick={() => toggle(bla)}
              disabled={!selected && isFull}
              className={`shrink-0 rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors sm:px-4 sm:py-2 sm:text-sm ${
                selected
                  ? 'bg-violet-100 text-violet-700 hover:bg-violet-200'
                  : isFull
                    ? 'bg-stone-100 text-stone-400 cursor-not-allowed'
                    : 'bg-violet-600 text-white hover:bg-violet-700'
              }`}
            >
              <span className="sm:hidden">
                {selected ? '- Compare' : '+ Compare'}
              </span>
              <span className="hidden sm:inline">
                {selected ? '- Remove from Compare' : '+ Add to Compare'}
              </span>
            </button>
          </div>
          {(product.is_biosimilar || product.is_interchangeable) && (
            <div className="mt-3">
              <InterchangeabilityIndicator product={product} size="lg" />
            </div>
          )}
        </div>

        <dl className="grid grid-cols-1 gap-3 px-4 py-4 sm:grid-cols-2 sm:gap-4 sm:px-6 sm:py-5">
          <DetailField label="BLA Number">
            <span className="font-mono">{product.bla_number}</span>
          </DetailField>
          <DetailField label="License Type">
            <Tooltip term={product.license_type}>
              {product.license_type}
            </Tooltip>
          </DetailField>
          <DetailField label="Applicant">{product.applicant}</DetailField>
          <DetailField label="Approval Date">
            {formatDate(product.approval_date)}
          </DetailField>
          <DetailField label="Dosage Form">{product.dosage_form}</DetailField>
          <DetailField label="Route">{product.route}</DetailField>
          <DetailField label="Strength">{product.strength}</DetailField>
          <DetailField label="Presentation">
            {product.product_presentation}
          </DetailField>
          <DetailField label="Marketing Status">
            {product.marketing_status}
          </DetailField>
          <DetailField label="Center">{product.center}</DetailField>
          <DetailField label="Exclusivity Expiration">
            {formatDate(product.exclusivity_expiration)}
          </DetailField>
          <DetailField label="Orphan Exclusivity">
            {formatDate(product.orphan_exclusivity)}
          </DetailField>
          <DetailField label="Pediatric Exclusivity">
            {formatDate(product.pediatric_exclusivity)}
          </DetailField>
        </dl>
      </div>

      {referenceProduct && (
        <div className="mt-6 overflow-hidden rounded-xl border border-stone-200 bg-white shadow-sm">
          <div className="px-4 py-3 sm:px-6 sm:py-4">
            <h2 className="text-sm font-medium text-stone-500 uppercase tracking-wider mb-2">
              Reference Product
            </h2>
            <Link
              to={`/product/${referenceProduct.bla_number}`}
              className="text-violet-700 hover:text-violet-900 font-semibold transition-colors"
            >
              {referenceProduct.proprietary_name ||
                referenceProduct.proper_name}
            </Link>
            <p className="text-sm text-stone-500 mt-0.5">
              <span className="font-mono text-xs">
                BLA {referenceProduct.bla_number}
              </span>
              <span className="mx-1.5">&middot;</span>
              {referenceProduct.applicant}
            </p>
          </div>
        </div>
      )}

      {relatedProducts.length > 1 && (
        <div className="mt-6">
          <BiosimilarGroup
            coreName={coreName}
            products={relatedProducts}
            currentBla={bla}
          />
        </div>
      )}
    </motion.div>
  );
}
