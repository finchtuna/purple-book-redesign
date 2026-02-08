export const LICENSE_TYPES = {
  REFERENCE: '351(a)',
  BIOSIMILAR: '351(k)',
};

export const BADGE_COLORS = {
  reference: {
    bg: 'bg-violet-100',
    text: 'text-violet-800',
    label: 'Reference Product',
  },
  biosimilar: {
    bg: 'bg-emerald-100',
    text: 'text-emerald-800',
    label: 'Biosimilar',
  },
  interchangeable: {
    bg: 'bg-amber-100',
    text: 'text-amber-800',
    label: 'Interchangeable',
  },
};

export const FILTER_OPTIONS = {
  licenseType: ['351(a)', '351(k)'],
  marketingStatus: ['Active', 'Discontinued', 'Voluntarily Revoked'],
  center: ['CDER', 'CBER'],
};

export const MAX_COMPARE = 4;

export const COMPARE_FIELDS = [
  { key: 'bla_number', label: 'BLA Number' },
  { key: 'proper_name', label: 'Proper Name' },
  { key: 'applicant', label: 'Applicant' },
  { key: 'license_type', label: 'License Type', format: 'tooltip' },
  { key: 'approval_date', label: 'Approval Date', format: 'date' },
  { key: 'dosage_form', label: 'Dosage Form' },
  { key: 'route', label: 'Route' },
  { key: 'strength', label: 'Strength' },
  { key: 'product_presentation', label: 'Presentation' },
  { key: 'marketing_status', label: 'Marketing Status' },
  { key: 'center', label: 'Center' },
];

export const FILTER_CATEGORIES = [
  {
    key: 'licenseType',
    label: 'License',
    field: 'license_type',
    options: ['351(a)', '351(k)'],
  },
  {
    key: 'marketingStatus',
    label: 'Status',
    field: 'marketing_status',
    options: ['Active', 'Discontinued', 'Voluntarily Revoked'],
  },
  {
    key: 'center',
    label: 'Center',
    field: 'center',
    options: ['CDER', 'CBER'],
  },
  {
    key: 'dosageForm',
    label: 'Dosage',
    field: 'dosage_form',
    dynamic: true,
  },
  {
    key: 'route',
    label: 'Route',
    field: 'route',
    dynamic: true,
  },
];

export const PRODUCT_TYPE_CARDS = [
  {
    type: 'reference',
    title: 'Reference Product',
    subtitle: '351(a)',
    tooltipTerm: '351(a)',
    description:
      'The original FDA-licensed biologic. All biosimilars are compared against this product.',
    color: 'violet',
  },
  {
    type: 'biosimilar',
    title: 'Biosimilar',
    subtitle: '351(k)',
    tooltipTerm: '351(k)',
    description:
      'A near-identical copy with no clinically meaningful differences from the reference product.',
    color: 'emerald',
  },
  {
    type: 'interchangeable',
    title: 'Interchangeable',
    subtitle: '351(k) + additional standards',
    tooltipTerm: 'interchangeable',
    description:
      'Can be substituted at the pharmacy without prescriber intervention, subject to state law.',
    color: 'amber',
  },
];

export const INTERCHANGEABILITY_LABELS = {
  eligible: {
    label: 'Pharmacy-level substitution eligible',
    description:
      'This interchangeable biosimilar may be substituted for the reference product at the pharmacy without prescriber intervention, subject to state pharmacy laws.',
  },
  notEligible: {
    label: 'Prescriber decision required',
    description:
      'This biosimilar is highly similar to its reference product but has not been designated as interchangeable. Substitution requires prescriber authorization.',
  },
};

export const GLOSSARY = {
  '351(a)':
    'A biological product licensed under Section 351(a) of the PHS Act. This is the original reference product.',
  '351(k)':
    'A biological product licensed under Section 351(k) of the PHS Act as biosimilar to or interchangeable with a reference product.',
  biosimilar:
    'A biological product that is highly similar to a reference product with no clinically meaningful differences in safety, purity, or potency.',
  interchangeable:
    'A biosimilar that meets additional standards and may be substituted for the reference product at the pharmacy without prescriber intervention (subject to state law).',
  BLA: 'Biologics License Application — the application submitted to FDA for marketing authorization of a biological product.',
  'reference product':
    'The single biological product licensed under 351(a) against which a biosimilar or interchangeable is evaluated.',
};
