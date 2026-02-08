import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const STORAGE_KEY = 'pb-guide-dismissed';

export function GuideBanner() {
  const [dismissed, setDismissed] = useState(
    () => localStorage.getItem(STORAGE_KEY) === 'true',
  );

  if (dismissed) return null;

  const handleDismiss = () => {
    localStorage.setItem(STORAGE_KEY, 'true');
    setDismissed(true);
  };

  return (
    <AnimatePresence>
      {!dismissed && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          exit={{ opacity: 0, height: 0 }}
          transition={{ duration: 0.25, ease: 'easeOut' }}
          className="overflow-hidden"
        >
          <div className="flex items-start gap-3 rounded-xl border border-violet-200 border-l-4 border-l-violet-400 bg-violet-50 px-4 py-3">
            <svg
              className="mt-0.5 h-5 w-5 shrink-0 text-violet-500"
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
            <p className="flex-1 text-sm leading-relaxed text-stone-600">
              <span className="font-semibold text-stone-700">
                Reading your results:{' '}
              </span>
              Products are grouped by their active ingredient. Look for{' '}
              <span className="font-medium text-violet-700">violet</span> badges
              for reference products,{' '}
              <span className="font-medium text-emerald-700">green</span> for
              biosimilars, and{' '}
              <span className="font-medium text-amber-700">
                amber with a star
              </span>{' '}
              for interchangeable biosimilars that can be substituted at the
              pharmacy.
            </p>
            <button
              type="button"
              onClick={handleDismiss}
              className="shrink-0 rounded-full p-1 text-stone-400 hover:bg-violet-100 hover:text-stone-600 transition-colors"
              aria-label="Dismiss guide"
            >
              <svg className="h-4 w-4" viewBox="0 0 16 16" fill="currentColor">
                <path d="M4.646 4.646a.5.5 0 01.708 0L8 7.293l2.646-2.647a.5.5 0 01.708.708L8.707 8l2.647 2.646a.5.5 0 01-.708.708L8 8.707l-2.646 2.647a.5.5 0 01-.708-.708L7.293 8 4.646 5.354a.5.5 0 010-.708z" />
              </svg>
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
