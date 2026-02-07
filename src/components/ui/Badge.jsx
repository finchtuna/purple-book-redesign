import { BADGE_COLORS } from '../../utils/constants';

/**
 * @param {{ type: 'reference' | 'biosimilar' | 'interchangeable' }} props
 */
export function Badge({ type }) {
  const config = BADGE_COLORS[type];
  if (!config) return null;

  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs font-semibold ${config.bg} ${config.text}`}
    >
      {type === 'interchangeable' && (
        <svg
          className="h-3 w-3"
          viewBox="0 0 12 12"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M6 1L7.5 4.5L11 5.5L8.5 8L9 11.5L6 10L3 11.5L3.5 8L1 5.5L4.5 4.5L6 1Z"
            fill="currentColor"
            opacity="0.7"
          />
        </svg>
      )}
      {config.label}
    </span>
  );
}
