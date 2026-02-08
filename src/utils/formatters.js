export function formatDate(dateStr) {
  if (!dateStr) return null;
  const date = new Date(dateStr);
  if (isNaN(date.getTime())) return dateStr;
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
}

export function normalizeName(name) {
  if (!name) return '';
  return name.trim().replace(/\s+/g, ' ');
}

export function extractCoreName(properName) {
  if (!properName) return '';
  return properName.split('-')[0].trim().toLowerCase();
}

export function getBadgeType(product) {
  if (product.is_interchangeable) return 'interchangeable';
  if (product.is_biosimilar) return 'biosimilar';
  return 'reference';
}
