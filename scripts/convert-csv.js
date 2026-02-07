import { readFileSync, writeFileSync } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';

const __dirname = dirname(fileURLToPath(import.meta.url));

// --- CSV Parsing ---

function parseCSVLine(line) {
  const fields = [];
  let current = '';
  let inQuotes = false;

  for (let i = 0; i < line.length; i++) {
    const ch = line[i];
    if (inQuotes) {
      if (ch === '"' && line[i + 1] === '"') {
        current += '"';
        i++;
      } else if (ch === '"') {
        inQuotes = false;
      } else {
        current += ch;
      }
    } else {
      if (ch === '"') {
        inQuotes = true;
      } else if (ch === ',') {
        fields.push(current.trim());
        current = '';
      } else {
        current += ch;
      }
    }
  }
  fields.push(current.trim());
  return fields;
}

// --- Date Parsing ---

const MONTHS = {
  Jan: 0, Feb: 1, Mar: 2, Apr: 3, May: 4, Jun: 5,
  Jul: 6, Aug: 7, Sep: 8, Oct: 9, Nov: 10, Dec: 11,
};

function parseDate(dateStr) {
  if (!dateStr || dateStr === 'N/A') return null;
  // Format: "25-Mar-25" or "15-Jun-21"
  const match = dateStr.match(/^(\d{1,2})-([A-Za-z]{3})-(\d{2,4})$/);
  if (!match) return null;

  const day = parseInt(match[1], 10);
  const month = MONTHS[match[2]];
  let year = parseInt(match[3], 10);

  if (month === undefined) return null;

  // Two-digit year: 00-30 -> 2000s, 31-99 -> 1900s
  if (year < 100) {
    year = year <= 30 ? 2000 + year : 1900 + year;
  }

  const d = new Date(year, month, day);
  const yyyy = d.getFullYear();
  const mm = String(d.getMonth() + 1).padStart(2, '0');
  const dd = String(d.getDate()).padStart(2, '0');
  return `${yyyy}-${mm}-${dd}`;
}

// --- Field Helpers ---

function nullIfEmpty(val) {
  if (!val || val === 'N/A' || val === '') return null;
  return val;
}

function deriveCoreName(properName) {
  if (!properName) return '';
  // Proper names like "bevacizumab-awwb" -> "bevacizumab"
  // Some have no suffix: "adalimumab" -> "adalimumab"
  return properName.split('-')[0].trim().toLowerCase();
}

function deriveLicenseType(blaType) {
  if (!blaType) return null;
  if (blaType.startsWith('351(k)')) return '351(k)';
  if (blaType.startsWith('351(a)')) return '351(a)';
  return blaType;
}

function deriveMarketingStatus(marketingStatus, licensure) {
  if (licensure === 'Voluntarily Revoked') return 'Voluntarily Revoked';
  if (marketingStatus === 'Disc') return 'Discontinued';
  return 'Active';
}

// --- Main ---

const CSV_PATH = process.argv[2] || join(__dirname, '..', 'purplebook-search-january-data-download.csv');
const OUT_PATH = join(__dirname, '..', 'src', 'data', 'products.json');

console.log(`Reading CSV from: ${CSV_PATH}`);

const raw = readFileSync(CSV_PATH, 'utf-8');

// Join multi-line quoted fields before splitting into logical rows.
// A line that opens a quote without closing it continues on the next line.
function splitCSVRows(text) {
  const rawLines = text.split(/\r?\n/);
  const rows = [];
  let pending = null;

  for (const line of rawLines) {
    if (pending !== null) {
      pending += '\n' + line;
    } else {
      pending = line;
    }

    // Count unescaped quotes. If odd, we're inside a multi-line field.
    const quoteCount = (pending.match(/"/g) || []).length;
    if (quoteCount % 2 === 0) {
      rows.push(pending);
      pending = null;
    }
  }
  if (pending !== null) rows.push(pending);
  return rows;
}

const lines = splitCSVRows(raw);

// Find all header rows and data rows
const HEADER_SIGNATURE = 'N/R/U,Applicant,BLA Number';
const headerIndices = [];

for (let i = 0; i < lines.length; i++) {
  if (lines[i].startsWith(HEADER_SIGNATURE)) {
    headerIndices.push(i);
  }
}

if (headerIndices.length === 0) {
  console.error('Could not find header row in CSV');
  process.exit(1);
}

console.log(`Found ${headerIndices.length} header row(s) at logical lines: ${headerIndices.map((i) => i + 1).join(', ')}`);

// Parse header columns from first occurrence
const headers = parseCSVLine(lines[headerIndices[0]]);

// Collect all data rows (everything after any header, until next header or empty section)
const dataRows = [];
for (let i = 0; i < lines.length; i++) {
  if (headerIndices.includes(i)) continue; // skip header rows
  if (i < headerIndices[0]) continue; // skip title rows before first header

  const line = lines[i].trim();
  if (!line || line.startsWith('Purple Book') || line.startsWith('Newly Approved')) continue;

  // Check if it's all commas (empty row)
  if (line.replace(/,/g, '').trim() === '') continue;

  const fields = parseCSVLine(line);
  // Must have a BLA Number (column index 2) to be a valid data row
  if (!fields[2] || fields[2].trim() === '') continue;

  dataRows.push(fields);
}

console.log(`Parsed ${dataRows.length} data rows`);

// Build products
const products = [];
const refProductsByName = new Map(); // proper_name -> bla_number (for reference products)

// First pass: create product objects
for (const fields of dataRows) {
  const blaType = fields[5] || '';
  const licenseType = deriveLicenseType(blaType);
  const isReference = blaType.startsWith('351(a)');
  const isBiosimilar = blaType.includes('Biosimilar') || blaType.includes('Interchangeable');
  const isInterchangeable = blaType.includes('Interchangeable');
  const properName = (fields[4] || '').trim();
  const blaNumber = (fields[2] || '').trim();
  const refProperName = nullIfEmpty(fields[13]);
  const refProprietaryName = nullIfEmpty(fields[14]);

  const product = {
    bla_number: blaNumber,
    proprietary_name: (fields[3] || '').trim(),
    proper_name: properName,
    core_name: deriveCoreName(properName),
    applicant: (fields[1] || '').trim(),
    license_type: licenseType,
    is_reference_product: isReference,
    is_biosimilar: isBiosimilar,
    is_interchangeable: isInterchangeable,
    reference_product_bla: null, // resolved in second pass
    _ref_proper_name: refProperName, // temp field for resolution
    _ref_proprietary_name: refProprietaryName, // temp field for resolution
    dosage_form: (fields[7] || '').trim().toLowerCase(),
    route: (fields[8] || '').trim().toLowerCase(),
    strength: (fields[6] || '').trim(),
    product_presentation: (fields[9] || '').trim(),
    approval_date: parseDate(fields[12]),
    marketing_status: deriveMarketingStatus(fields[10], fields[11]),
    exclusivity_expiration: parseDate(fields[21]),
    orphan_exclusivity: parseDate(fields[24]),
    pediatric_exclusivity: null, // not in CSV
    center: (fields[19] || '').trim(),
    supplement_number: nullIfEmpty(fields[15]),
  };

  products.push(product);

  // Index reference products by proprietary name for BLA resolution
  if (isReference) {
    const propName = product.proprietary_name;
    if (propName) {
      refProductsByName.set(propName.toLowerCase(), blaNumber);
    }
  }
}

// Second pass: resolve reference_product_bla for biosimilars
let resolved = 0;
let unresolved = 0;

for (const product of products) {
  if (product.is_biosimilar && product._ref_proprietary_name) {
    const refBla = refProductsByName.get(product._ref_proprietary_name.toLowerCase());
    if (refBla) {
      product.reference_product_bla = refBla;
      resolved++;
    } else {
      unresolved++;
    }
  }

  // Clean up temp fields
  delete product._ref_proper_name;
  delete product._ref_proprietary_name;
}

console.log(`Reference BLA resolution: ${resolved} resolved, ${unresolved} unresolved`);

// Write output
writeFileSync(OUT_PATH, JSON.stringify(products, null, 2), 'utf-8');
console.log(`Wrote ${products.length} products to ${OUT_PATH}`);

// Summary stats
const coreNames = new Set(products.map((p) => p.core_name));
const refs = products.filter((p) => p.is_reference_product);
const biosimilars = products.filter((p) => p.is_biosimilar && !p.is_interchangeable);
const interchangeables = products.filter((p) => p.is_interchangeable);

console.log('\n--- Summary ---');
console.log(`Total products: ${products.length}`);
console.log(`Unique core names: ${coreNames.size}`);
console.log(`Reference products [351(a)]: ${refs.length}`);
console.log(`Biosimilars [351(k)]: ${biosimilars.length}`);
console.log(`Interchangeables: ${interchangeables.length}`);
console.log(`Active: ${products.filter((p) => p.marketing_status === 'Active').length}`);
console.log(`Discontinued: ${products.filter((p) => p.marketing_status === 'Discontinued').length}`);
console.log(`Revoked: ${products.filter((p) => p.marketing_status === 'Voluntarily Revoked').length}`);
