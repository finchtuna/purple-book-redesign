import { motion } from 'framer-motion';

/**
 * @param {{ label: string, active?: boolean, onClick: () => void }} props
 */
export function Chip({ label, active = false, onClick }) {
  return (
    <motion.button
      type="button"
      onClick={onClick}
      className={`inline-flex items-center rounded-full px-3 py-1.5 text-sm font-medium transition-colors ${
        active
          ? 'bg-violet-600 text-white'
          : 'bg-stone-100 text-stone-600 hover:bg-stone-200'
      }`}
      whileTap={{ scale: 0.95 }}
      transition={{ type: 'spring', stiffness: 400, damping: 17 }}
    >
      {label}
      {active && (
        <svg
          className="ml-1.5 h-3.5 w-3.5"
          viewBox="0 0 14 14"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M4 4L10 10M10 4L4 10"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </svg>
      )}
    </motion.button>
  );
}
