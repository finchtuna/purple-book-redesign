import { useState, useMemo, useCallback, useRef } from 'react';
import Fuse from 'fuse.js';
import { allProducts } from '../data/products';

const FUSE_OPTIONS = {
  keys: [
    { name: 'bla_number', weight: 1.0 },
    { name: 'proprietary_name', weight: 0.9 },
    { name: 'proper_name', weight: 0.7 },
    { name: 'core_name', weight: 0.6 },
    { name: 'applicant', weight: 0.3 },
  ],
  threshold: 0.35,
  includeScore: true,
  ignoreLocation: true,
  minMatchCharLength: 2,
};

const TYPEAHEAD_LIMIT = 8;

export function groupByCoreName(items) {
  const groups = new Map();
  for (const product of items) {
    const key = product.core_name || product.proper_name;
    if (!groups.has(key)) {
      groups.set(key, []);
    }
    groups.get(key).push(product);
  }

  for (const [, group] of groups) {
    group.sort((a, b) => {
      if (a.is_reference_product && !b.is_reference_product) return -1;
      if (!a.is_reference_product && b.is_reference_product) return 1;
      if (a.is_interchangeable && !b.is_interchangeable) return 1;
      if (!a.is_interchangeable && b.is_interchangeable) return -1;
      const nameA = a.proprietary_name || a.proper_name || '';
      const nameB = b.proprietary_name || b.proper_name || '';
      return nameA.localeCompare(nameB);
    });
  }

  return groups;
}

/**
 * Search state and helpers for Purple Book product discovery.
 */
export function useSearch() {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);
  const [grouped, setGrouped] = useState(new Map());
  const [isSearching, setIsSearching] = useState(false);
  const searchTimerRef = useRef(null);

  const fuse = useMemo(() => new Fuse(allProducts, FUSE_OPTIONS), []);

  const search = useCallback(
    (searchQuery) => {
      setQuery(searchQuery);
      const trimmed = searchQuery.trim();

      if (!trimmed) {
        setResults([]);
        setGrouped(new Map());
        setIsSearching(false);
        return;
      }

      setIsSearching(true);

      // Exact BLA match takes priority
      const exactBla = allProducts.filter((p) => p.bla_number === trimmed);
      if (exactBla.length > 0) {
        setResults(exactBla);
        setGrouped(groupByCoreName(exactBla));
        setIsSearching(false);
        return;
      }

      const fuseResults = fuse.search(trimmed);
      const items = fuseResults.map((r) => r.item);
      setResults(items);
      setGrouped(groupByCoreName(items));
      setIsSearching(false);
    },
    [fuse],
  );

  const typeahead = useCallback(
    (searchQuery) => {
      const trimmed = searchQuery.trim();
      if (!trimmed || trimmed.length < 2) return [];

      const exactBla = allProducts.filter((p) => p.bla_number === trimmed);
      if (exactBla.length > 0) {
        return exactBla.slice(0, TYPEAHEAD_LIMIT);
      }

      return fuse
        .search(trimmed, { limit: TYPEAHEAD_LIMIT })
        .map((r) => r.item);
    },
    [fuse],
  );

  const debouncedSearch = useCallback(
    (searchQuery) => {
      setQuery(searchQuery);
      if (searchTimerRef.current) {
        clearTimeout(searchTimerRef.current);
      }
      searchTimerRef.current = setTimeout(() => {
        search(searchQuery);
      }, 150);
    },
    [search],
  );

  return {
    query,
    results,
    grouped,
    isSearching,
    search,
    typeahead,
    debouncedSearch,
    setQuery,
    totalProducts: allProducts.length,
  };
}
