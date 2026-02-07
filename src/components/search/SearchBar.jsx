import { useState, useRef, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useSearch } from '../../hooks/useSearch';
import { Badge } from '../ui/Badge';

function getBadgeType(product) {
  if (product.is_interchangeable) return 'interchangeable';
  if (product.is_biosimilar) return 'biosimilar';
  return 'reference';
}

/**
 * @param {{ autoFocus?: boolean, size?: 'default' | 'large' }} props
 */
export function SearchBar({ autoFocus = false, size = 'default' }) {
  const { typeahead, totalProducts } = useSearch();
  const [input, setInput] = useState('');
  const [suggestions, setSuggestions] = useState([]);
  const [open, setOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);
  const [focused, setFocused] = useState(false);
  const inputRef = useRef(null);
  const wrapperRef = useRef(null);
  const navigate = useNavigate();

  const isLarge = size === 'large';

  useEffect(() => {
    if (autoFocus && inputRef.current) {
      inputRef.current.focus();
    }
  }, [autoFocus]);

  useEffect(() => {
    function handleClickOutside(e) {
      if (wrapperRef.current && !wrapperRef.current.contains(e.target)) {
        setOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleChange = useCallback(
    (e) => {
      const value = e.target.value;
      setInput(value);
      setActiveIndex(-1);
      if (value.trim().length >= 2) {
        const matches = typeahead(value);
        setSuggestions(matches);
        setOpen(matches.length > 0);
      } else {
        setSuggestions([]);
        setOpen(false);
      }
    },
    [typeahead],
  );

  const submitSearch = useCallback(
    (q) => {
      const trimmed = (q || input).trim();
      if (!trimmed) return;
      setOpen(false);
      navigate(`/search?q=${encodeURIComponent(trimmed)}`);
    },
    [input, navigate],
  );

  const handleKeyDown = useCallback(
    (e) => {
      if (!open) {
        if (e.key === 'Enter') {
          submitSearch();
        }
        return;
      }
      switch (e.key) {
        case 'ArrowDown':
          e.preventDefault();
          setActiveIndex((prev) =>
            prev < suggestions.length - 1 ? prev + 1 : 0,
          );
          break;
        case 'ArrowUp':
          e.preventDefault();
          setActiveIndex((prev) =>
            prev > 0 ? prev - 1 : suggestions.length - 1,
          );
          break;
        case 'Enter':
          e.preventDefault();
          if (activeIndex >= 0 && suggestions[activeIndex]) {
            const p = suggestions[activeIndex];
            submitSearch(p.proprietary_name || p.proper_name);
          } else {
            submitSearch();
          }
          break;
        case 'Escape':
          setOpen(false);
          setActiveIndex(-1);
          break;
      }
    },
    [open, suggestions, activeIndex, submitSearch],
  );

  const handleSuggestionClick = useCallback(
    (product) => {
      const name = product.proprietary_name || product.proper_name;
      setInput(name);
      setOpen(false);
      submitSearch(name);
    },
    [submitSearch],
  );

  return (
    <div ref={wrapperRef} className="relative w-full">
      <motion.div
        animate={{ scale: focused ? 1.02 : 1 }}
        transition={{ type: 'spring', stiffness: 300, damping: 20 }}
        className={`flex items-center rounded-xl border bg-white shadow-sm transition-shadow ${
          focused
            ? 'border-violet-400 shadow-md shadow-violet-100'
            : 'border-stone-200'
        }`}
      >
        <svg
          className={`ml-4 shrink-0 text-stone-400 ${isLarge ? 'h-6 w-6' : 'h-5 w-5'}`}
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={2}
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z"
          />
        </svg>
        <input
          ref={inputRef}
          type="text"
          value={input}
          onChange={handleChange}
          onKeyDown={handleKeyDown}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          placeholder={`Search ${totalProducts.toLocaleString()} biological products...`}
          className={`w-full bg-transparent outline-none placeholder:text-stone-400 ${
            isLarge ? 'px-4 py-4 text-lg' : 'px-3 py-3 text-sm'
          }`}
          role="combobox"
          aria-expanded={open}
          aria-haspopup="listbox"
          aria-autocomplete="list"
          aria-activedescendant={
            activeIndex >= 0 ? `suggestion-${activeIndex}` : undefined
          }
        />
        {input && (
          <button
            type="button"
            onClick={() => {
              setInput('');
              setSuggestions([]);
              setOpen(false);
              inputRef.current?.focus();
            }}
            className="mr-2 shrink-0 rounded-full p-1 text-stone-400 hover:bg-stone-100 hover:text-stone-600 transition-colors"
            aria-label="Clear search"
          >
            <svg className="h-4 w-4" viewBox="0 0 16 16" fill="currentColor">
              <path d="M4.646 4.646a.5.5 0 01.708 0L8 7.293l2.646-2.647a.5.5 0 01.708.708L8.707 8l2.647 2.646a.5.5 0 01-.708.708L8 8.707l-2.646 2.647a.5.5 0 01-.708-.708L7.293 8 4.646 5.354a.5.5 0 010-.708z" />
            </svg>
          </button>
        )}
      </motion.div>

      {open && suggestions.length > 0 && (
        <ul
          role="listbox"
          className="absolute left-0 right-0 z-40 mt-2 max-h-96 overflow-auto rounded-xl border border-stone-200 bg-white shadow-lg"
        >
          {suggestions.map((product, i) => (
            <li
              key={`${product.bla_number}-${i}`}
              id={`suggestion-${i}`}
              role="option"
              aria-selected={i === activeIndex}
              className={`flex cursor-pointer items-center justify-between gap-3 px-4 py-3 transition-colors ${
                i === activeIndex ? 'bg-violet-50' : 'hover:bg-stone-50'
              }`}
              onMouseDown={() => handleSuggestionClick(product)}
              onMouseEnter={() => setActiveIndex(i)}
            >
              <div className="min-w-0 flex-1">
                <p className="truncate font-medium text-stone-900">
                  {product.proprietary_name || product.proper_name}
                </p>
                <p className="truncate text-xs text-stone-500">
                  {product.proper_name}
                  <span className="mx-1">&middot;</span>
                  <span className="font-mono">BLA {product.bla_number}</span>
                </p>
              </div>
              <Badge type={getBadgeType(product)} />
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
