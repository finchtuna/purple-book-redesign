import rawProducts from './products.json';

function scoreProductRecord(product) {
  let score = 0;

  // Prefer original entries over supplements for BLA-level canonical views.
  if (!product.supplement_number) score += 100;
  if (product.is_reference_product) score += 20;
  if (product.is_interchangeable) score += 10;
  if (product.approval_date) score += 5;

  return score;
}

function pickCanonicalRecord(records) {
  if (records.length === 1) return records[0];

  return records.slice().sort((a, b) => {
    const scoreDiff = scoreProductRecord(b) - scoreProductRecord(a);
    if (scoreDiff !== 0) return scoreDiff;

    // Tie-break to oldest approval date (usually original licensure).
    const dateA = a.approval_date || '9999-12-31';
    const dateB = b.approval_date || '9999-12-31';
    return dateA.localeCompare(dateB);
  })[0];
}

function buildCanonicalProductsByBla(products) {
  const grouped = new Map();

  for (const product of products) {
    if (!grouped.has(product.bla_number)) {
      grouped.set(product.bla_number, []);
    }
    grouped.get(product.bla_number).push(product);
  }

  const canonical = new Map();
  for (const [bla, records] of grouped.entries()) {
    canonical.set(bla, pickCanonicalRecord(records));
  }
  return canonical;
}

export const allProducts = rawProducts;
export const productsByBla = buildCanonicalProductsByBla(allProducts);
export const canonicalProducts = [...productsByBla.values()];
