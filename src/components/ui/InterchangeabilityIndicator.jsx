import { Tooltip } from './Tooltip';
import { INTERCHANGEABILITY_LABELS } from '../../utils/constants';

function ShieldCheckIcon({ className }) {
  return (
    <svg
      className={className}
      viewBox="0 0 20 20"
      fill="currentColor"
      aria-hidden="true"
    >
      <path
        fillRule="evenodd"
        d="M9.661 2.237a.531.531 0 01.678 0 11.947 11.947 0 007.078 2.749.5.5 0 01.479.425c.069.52.104 1.05.104 1.59 0 5.162-3.26 9.563-7.834 11.256a.48.48 0 01-.332 0C5.26 16.564 2 12.163 2 7c0-.54.035-1.07.104-1.59a.5.5 0 01.48-.425 11.947 11.947 0 007.077-2.749Zm4.196 5.954a.75.75 0 00-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 10-1.06 1.061l2.5 2.5a.75.75 0 001.137-.089l4-5.5Z"
        clipRule="evenodd"
      />
    </svg>
  );
}

function InfoIcon({ className }) {
  return (
    <svg
      className={className}
      viewBox="0 0 20 20"
      fill="currentColor"
      aria-hidden="true"
    >
      <path
        fillRule="evenodd"
        d="M18 10a8 8 0 11-16 0 8 8 0 0116 0Zm-7-4a1 1 0 11-2 0 1 1 0 012 0ZM9 9a.75.75 0 000 1.5h.253a.25.25 0 01.244.304l-.459 2.066A1.75 1.75 0 0010.747 15H11a.75.75 0 000-1.5h-.253a.25.25 0 01-.244-.304l.459-2.066A1.75 1.75 0 009.253 9H9Z"
        clipRule="evenodd"
      />
    </svg>
  );
}

/**
 * @param {{ product: { is_interchangeable: boolean, is_biosimilar: boolean }, size?: 'sm' | 'lg' }} props
 */
export function InterchangeabilityIndicator({ product, size = 'sm' }) {
  if (!product.is_biosimilar && !product.is_interchangeable) return null;

  const isEligible = product.is_interchangeable;
  const config = isEligible
    ? INTERCHANGEABILITY_LABELS.eligible
    : INTERCHANGEABILITY_LABELS.notEligible;

  const iconSize = size === 'lg' ? 'h-4 w-4' : 'h-3.5 w-3.5';
  const textSize = size === 'lg' ? 'text-sm' : 'text-xs';

  const inner = (
    <div
      className={`flex items-center gap-1.5 ${
        isEligible ? 'text-emerald-700' : 'text-stone-400'
      }`}
    >
      {isEligible ? (
        <ShieldCheckIcon className={`${iconSize} shrink-0`} />
      ) : (
        <InfoIcon className={`${iconSize} shrink-0`} />
      )}
      <Tooltip term={isEligible ? 'interchangeable' : 'biosimilar'}>
        <span className={textSize}>{config.label}</span>
      </Tooltip>
    </div>
  );

  if (size === 'lg') {
    return (
      <div
        className={`rounded-lg px-3 py-2 ${
          isEligible
            ? 'border border-emerald-200 bg-emerald-50'
            : 'border border-stone-200 bg-stone-50'
        }`}
      >
        {inner}
      </div>
    );
  }

  return inner;
}
