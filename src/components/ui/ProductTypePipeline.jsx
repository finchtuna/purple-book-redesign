import { motion } from 'framer-motion';
import { Tooltip } from './Tooltip';
import { PRODUCT_TYPE_CARDS } from '../../utils/constants';

const COLOR_MAP = {
  violet: {
    border: 'border-l-violet-400',
    bg: 'bg-violet-50',
    icon: 'text-violet-600',
  },
  emerald: {
    border: 'border-l-emerald-400',
    bg: 'bg-emerald-50',
    icon: 'text-emerald-600',
  },
  amber: {
    border: 'border-l-amber-400',
    bg: 'bg-amber-50',
    icon: 'text-amber-600',
  },
};

const ICONS = {
  reference: (
    <svg viewBox="0 0 20 20" fill="currentColor" className="h-6 w-6">
      <path
        fillRule="evenodd"
        d="M10.868 2.884c-.321-.772-1.415-.772-1.736 0l-1.83 4.401-4.753.381c-.833.067-1.171 1.107-.536 1.651l3.62 3.102-1.106 4.637c-.194.813.691 1.456 1.405 1.02L10 15.591l4.069 2.485c.713.436 1.598-.207 1.404-1.02l-1.106-4.637 3.62-3.102c.635-.544.297-1.584-.536-1.65l-4.752-.382-1.831-4.401Z"
        clipRule="evenodd"
      />
    </svg>
  ),
  biosimilar: (
    <svg viewBox="0 0 20 20" fill="currentColor" className="h-6 w-6">
      <path d="M15.98 1.804a1 1 0 00-1.96 0l-.24 1.192a1 1 0 01-.784.784l-1.192.238a1 1 0 000 1.962l1.192.238a1 1 0 01.784.785l.24 1.192a1 1 0 001.96 0l.239-1.192a1 1 0 01.784-.785l1.192-.238a1 1 0 000-1.962l-1.192-.238a1 1 0 01-.784-.784l-.24-1.192ZM6.949 5.684a1 1 0 00-1.898 0l-.683 2.051a1 1 0 01-.633.633l-2.052.683a1 1 0 000 1.898l2.052.684a1 1 0 01.633.632l.683 2.052a1 1 0 001.898 0l.683-2.052a1 1 0 01.633-.632l2.052-.684a1 1 0 000-1.898l-2.052-.683a1 1 0 01-.633-.633L6.95 5.684ZM13.949 13.684a1 1 0 00-1.898 0l-.184.551a1 1 0 01-.632.633l-.551.183a1 1 0 000 1.898l.551.184a1 1 0 01.632.632l.184.551a1 1 0 001.898 0l.184-.551a1 1 0 01.632-.632l.551-.184a1 1 0 000-1.898l-.551-.183a1 1 0 01-.632-.633l-.184-.551Z" />
    </svg>
  ),
  interchangeable: (
    <svg viewBox="0 0 20 20" fill="currentColor" className="h-6 w-6">
      <path
        fillRule="evenodd"
        d="M15.312 11.424a5.5 5.5 0 01-9.201 2.466l-.312-.311h2.433a.75.75 0 000-1.5H4.598a.75.75 0 00-.75.75v3.634a.75.75 0 001.5 0v-2.033a6.999 6.999 0 0011.215-3.006.75.75 0 10-1.251 0ZM4.688 8.576a5.5 5.5 0 019.201-2.466l.312.311h-2.433a.75.75 0 000 1.5h3.634a.75.75 0 00.75-.75V3.537a.75.75 0 00-1.5 0v2.033A6.999 6.999 0 003.437 8.576a.75.75 0 101.25 0Z"
        clipRule="evenodd"
      />
    </svg>
  ),
};

function ArrowRight() {
  return (
    <svg
      className="hidden h-5 w-5 shrink-0 text-stone-300 sm:block"
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth={2}
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3"
      />
    </svg>
  );
}

function ArrowDown() {
  return (
    <svg
      className="mx-auto h-5 w-5 text-stone-300 sm:hidden"
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth={2}
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M12 4.5v15m0 0l6.75-6.75M12 19.5l-6.75-6.75"
      />
    </svg>
  );
}

export function ProductTypePipeline() {
  return (
    <motion.div
      className="flex flex-col items-center gap-3 sm:flex-row sm:gap-4"
      initial="hidden"
      animate="visible"
      variants={{
        visible: { transition: { staggerChildren: 0.08 } },
      }}
    >
      {PRODUCT_TYPE_CARDS.map((card, i) => {
        const colors = COLOR_MAP[card.color];
        return (
          <div key={card.type} className="contents">
            {i > 0 && (
              <>
                <ArrowRight />
                <ArrowDown />
              </>
            )}
            <motion.div
              variants={{
                hidden: { opacity: 0, y: 12 },
                visible: { opacity: 1, y: 0 },
              }}
              transition={{ duration: 0.25, ease: 'easeOut' }}
              className={`w-full rounded-xl border border-stone-200 border-l-4 ${colors.border} ${colors.bg} px-4 py-4 shadow-sm sm:flex-1`}
            >
              <div className={`mb-2 ${colors.icon}`}>{ICONS[card.type]}</div>
              <h3 className="text-sm font-semibold text-stone-900">
                {card.title}
              </h3>
              <p className="mt-0.5 text-xs text-stone-500">
                <Tooltip term={card.tooltipTerm || card.subtitle}>
                  {card.subtitle}
                </Tooltip>
              </p>
              <p className="mt-2 text-sm leading-relaxed text-stone-600">
                {card.description}
              </p>
            </motion.div>
          </div>
        );
      })}
    </motion.div>
  );
}
