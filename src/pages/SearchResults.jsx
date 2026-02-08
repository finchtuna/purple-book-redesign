import { useEffect, useState, useMemo, useCallback } from 'react';
import { useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useSearch, groupByCoreName } from '../hooks/useSearch';
import { SearchBar } from '../components/search/SearchBar';
import { ResultCard } from '../components/search/ResultCard';
import { FilterPanel } from '../components/search/FilterPanel';
import { EmptyState } from '../components/ui/EmptyState';
import { GuideBanner } from '../components/ui/GuideBanner';
import { FILTER_CATEGORIES } from '../utils/constants';

function buildEmptyFilters() {
  const filters = {};
  for (const cat of FILTER_CATEGORIES) {
    filters[cat.key] = new Set();
  }
  return filters;
}

function applyFilters(items, activeFilters) {
  return items.filter((product) => {
    for (const cat of FILTER_CATEGORIES) {
      const active = activeFilters[cat.key];
      if (active && active.size > 0) {
        const value = product[cat.field];
        if (!active.has(value)) return false;
      }
    }
    return true;
  });
}

export default function SearchResults() {
  const [searchParams] = useSearchParams();
  const queryParam = searchParams.get('q') || '';
  const { query, results, isSearching, search } = useSearch();
  const [activeFilters, setActiveFilters] = useState(buildEmptyFilters);

  useEffect(() => {
    if (queryParam && queryParam !== query) {
      search(queryParam);
    }
  }, [queryParam, query, search]);

  useEffect(() => {
    setActiveFilters(buildEmptyFilters());
  }, [queryParam]);

  const handleFilterChange = useCallback((category, value) => {
    setActiveFilters((prev) => {
      const next = { ...prev };
      const set = new Set(prev[category]);
      if (set.has(value)) {
        set.delete(value);
      } else {
        set.add(value);
      }
      next[category] = set;
      return next;
    });
  }, []);

  const handleClearFilters = useCallback(() => {
    setActiveFilters(buildEmptyFilters());
  }, []);

  const filteredResults = useMemo(
    () => applyFilters(results, activeFilters),
    [results, activeFilters],
  );

  const filteredGrouped = useMemo(
    () => groupByCoreName(filteredResults),
    [filteredResults],
  );

  const groupEntries = [...filteredGrouped.entries()];
  const hasActiveFilters = Object.values(activeFilters).some(
    (set) => set.size > 0,
  );

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25, ease: 'easeOut' }}
      className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8"
    >
      <div className="mb-8">
        <SearchBar />
      </div>

      {isSearching && (
        <p className="text-center text-stone-400">Searching...</p>
      )}

      {!isSearching && query && results.length === 0 && (
        <EmptyState
          title="No results found"
          message={`No biological products matched "${query}". Try a different search term or check the spelling.`}
        />
      )}

      {!isSearching && results.length > 0 && (
        <>
          <div className="mb-4">
            <GuideBanner />
          </div>
          <div className="mb-6">
            <FilterPanel
              results={results}
              activeFilters={activeFilters}
              onFilterChange={handleFilterChange}
              onClearAll={handleClearFilters}
            />
          </div>
          <div className="mb-6 flex items-center justify-between">
            <p className="text-sm text-stone-500">
              {filteredResults.length} of {results.length} product
              {results.length !== 1 ? 's' : ''} in {groupEntries.length} group
              {groupEntries.length !== 1 ? 's' : ''}
            </p>
          </div>

          {filteredResults.length === 0 && hasActiveFilters ? (
            <EmptyState
              title="No products match filters"
              message="Try removing some filters to see more results."
            />
          ) : (
            <motion.div
              className="flex flex-col gap-4"
              initial="hidden"
              animate="visible"
              variants={{
                visible: { transition: { staggerChildren: 0.04 } },
              }}
            >
              {groupEntries.map(([coreName, products]) => (
                <motion.div
                  key={coreName}
                  variants={{
                    hidden: { opacity: 0, y: 12 },
                    visible: { opacity: 1, y: 0 },
                  }}
                  transition={{ duration: 0.25, ease: 'easeOut' }}
                >
                  <ResultCard coreName={coreName} products={products} />
                </motion.div>
              ))}
            </motion.div>
          )}
        </>
      )}

      {!isSearching && !query && (
        <div className="text-center py-12">
          <p className="text-stone-400">
            Enter a search term to find biological products.
          </p>
        </div>
      )}
    </motion.div>
  );
}
