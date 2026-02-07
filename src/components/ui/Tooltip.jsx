import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { GLOSSARY } from '../../utils/constants';

/**
 * @param {{ term: string, children?: import('react').ReactNode }} props
 */
export function Tooltip({ term, children }) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);
  const definition = GLOSSARY[term];

  useEffect(() => {
    function handleClickOutside(e) {
      if (ref.current && !ref.current.contains(e.target)) {
        setOpen(false);
      }
    }
    if (open) {
      document.addEventListener('mousedown', handleClickOutside);
      return () =>
        document.removeEventListener('mousedown', handleClickOutside);
    }
  }, [open]);

  if (!definition) return children || term;

  return (
    <span ref={ref} className="relative inline-block">
      <button
        type="button"
        className="cursor-help border-b border-dashed border-violet-400 text-violet-700 hover:text-violet-900 transition-colors"
        onClick={() => setOpen((prev) => !prev)}
        onMouseEnter={() => setOpen(true)}
        onMouseLeave={() => setOpen(false)}
      >
        {children || term}
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 4 }}
            transition={{ duration: 0.15 }}
            className="absolute bottom-full left-1/2 z-50 mb-2 w-56 -translate-x-1/2 rounded-lg bg-violet-900 px-3 py-2 text-sm text-white shadow-lg sm:w-64"
          >
            <span className="font-semibold">{term}</span>
            <span className="mx-1">&mdash;</span>
            {definition}
            <div className="absolute left-1/2 top-full -translate-x-1/2 border-4 border-transparent border-t-violet-900" />
          </motion.div>
        )}
      </AnimatePresence>
    </span>
  );
}
