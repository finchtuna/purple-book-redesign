import { useMemo } from 'react';
import { motion } from 'framer-motion';
import { Chip } from '../ui/Chip';
import { FILTER_CATEGORIES } from '../../utils/constants';

/**
 * @param {{
 *   results: Array<import('../../data/products.json')[number]>,
 *   activeFilters: Record<string, Set<string>>,
 *   onFilterChange: (category: string, value: string) => void,
 *   onClearAll: () => void
 * }} props
 */
export function FilterPanel({
  results,
  activeFilters,
  onFilterChange,
  onClearAll,
}) {
  const categories = useMemo(() => {
    return FILTER_CATEGORIES.map((cat) => {
      if (cat.options) return cat;

      const values = [
        ...new Set(results.map((p) => p[cat.field]).filter(Boolean)),
      ].sort();
      return { ...cat, options: values };
    });
  }, [results]);

  const activeCount = Object.values(activeFilters).reduce(
    (sum, set) => sum + set.size,
    0,
  );

  return (
    <motion.div
      initial={{ opacity: 0, y: -8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.2 }}
      className="space-y-3"
    >
      {categories.map((cat) => {
        if (!cat.options || cat.options.length === 0) return null;
        return (
          <div key={cat.key}>
            <span className="mb-1.5 block text-xs font-medium text-stone-400 uppercase tracking-wider sm:mb-0 sm:hidden">
              {cat.label}
            </span>
            <div className="flex flex-wrap items-center gap-2">
              <span className="hidden text-xs font-medium text-stone-400 uppercase tracking-wider w-24 shrink-0 sm:inline-block">
                {cat.label}
              </span>
              {cat.options.map((option) => (
                <Chip
                  key={option}
                  label={option}
                  active={activeFilters[cat.key]?.has(option) || false}
                  onClick={() => onFilterChange(cat.key, option)}
                />
              ))}
            </div>
          </div>
        );
      })}
      {activeCount > 0 && (
        <div className="flex items-center gap-3 pt-1">
          <span className="text-sm text-violet-600 font-medium">
            {activeCount} filter{activeCount !== 1 ? 's' : ''} active
          </span>
          <button
            type="button"
            onClick={onClearAll}
            className="text-sm text-stone-400 hover:text-stone-600 transition-colors"
          >
            Clear all
          </button>
        </div>
      )}
    </motion.div>
  );
}
