const DOSAGE_ICONS = {
  injection: {
    label: 'Injection',
    svg: 'M19.5 9l-7.5-6-7.5 6M12 3v18',
  },
  solution: {
    label: 'Solution',
    svg: 'M12 2.69l5.66 5.66a8 8 0 11-11.31 0L12 2.69z',
  },
  powder: {
    label: 'Powder',
    svg: 'M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4',
  },
  suspension: {
    label: 'Suspension',
    svg: 'M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M7 19h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2z',
  },
};

function matchDosageForm(dosageForm) {
  if (!dosageForm) return [];
  const lower = dosageForm.toLowerCase();
  const matched = [];
  for (const [key, config] of Object.entries(DOSAGE_ICONS)) {
    if (lower.includes(key)) {
      matched.push(config);
    }
  }
  return matched;
}

/**
 * @param {{ dosageForm?: string | null }} props
 */
export function DosageIcons({ dosageForm }) {
  const icons = matchDosageForm(dosageForm);
  if (icons.length === 0) return null;

  return (
    <div className="flex items-center gap-1.5">
      {icons.map((icon) => (
        <span
          key={icon.label}
          title={icon.label}
          className="inline-flex items-center rounded-md bg-stone-100 px-1.5 py-0.5 text-xs text-stone-500"
        >
          <svg
            className="mr-1 h-3 w-3"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={1.5}
          >
            <path strokeLinecap="round" strokeLinejoin="round" d={icon.svg} />
          </svg>
          {icon.label}
        </span>
      ))}
    </div>
  );
}
