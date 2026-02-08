import rawProducts from './products.json';

function getDateValue(product) {
  if (!product.approval_date) return Number.NEGATIVE_INFINITY;
  const time = Date.parse(product.approval_date);
  return Number.isNaN(time) ? Number.NEGATIVE_INFINITY : time;
}

function pickCanonicalRecord(records) {
  if (records.length === 1) return records[0];

  return records.slice().sort((a, b) => {
    // Canonical BLA view should reflect the latest FDA record first.
    const dateDiff = getDateValue(b) - getDateValue(a);
    if (dateDiff !== 0) return dateDiff;

    // On same date, prefer supplement rows because they are post-approval updates.
    if (!!a.supplement_number !== !!b.supplement_number) {
      return a.supplement_number ? -1 : 1;
    }

    // Keep reference products stable where applicable.
    if (a.is_reference_product !== b.is_reference_product) {
      return a.is_reference_product ? -1 : 1;
    }

    // Final deterministic tie-breaker.
    return (a.proprietary_name || '').localeCompare(b.proprietary_name || '');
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
