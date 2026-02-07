import { readFileSync } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const data = JSON.parse(readFileSync(join(__dirname, '..', 'src', 'data', 'products.json'), 'utf-8'));

console.log('=== DATA MODEL VALIDATION ===\n');

// Basic counts
console.log('--- Counts ---');
console.log('Total products:', data.length);
const coreNames = new Set(data.map((p) => p.core_name));
console.log('Unique core names:', coreNames.size);

const refs = data.filter((p) => p.is_reference_product);
const bios = data.filter((p) => p.is_biosimilar && !p.is_interchangeable);
const inters = data.filter((p) => p.is_interchangeable);
console.log('Reference [351(a)]:', refs.length);
console.log('Biosimilar only:', bios.length);
console.log('Interchangeable:', inters.length);
console.log('Total 351(k):', bios.length + inters.length);

// Marketing status breakdown
console.log('\n--- Marketing Status ---');
const statuses = {};
data.forEach((p) => { statuses[p.marketing_status] = (statuses[p.marketing_status] || 0) + 1; });
Object.entries(statuses).forEach(([k, v]) => console.log(`  ${k}: ${v}`));

// Center breakdown
console.log('\n--- Center ---');
const centers = {};
data.forEach((p) => { centers[p.center] = (centers[p.center] || 0) + 1; });
Object.entries(centers).forEach(([k, v]) => console.log(`  ${k}: ${v}`));

// Validate: all biosimilars have reference_product_bla
console.log('\n--- Reference Resolution ---');
const allBioAndInter = [...bios, ...inters];
const withRef = allBioAndInter.filter((p) => p.reference_product_bla);
const withoutRef = allBioAndInter.filter((p) => !p.reference_product_bla);
console.log('Biosimilars/interchangeables with resolved ref BLA:', withRef.length);
console.log('Without resolved ref BLA:', withoutRef.length);
if (withoutRef.length > 0) {
  withoutRef.slice(0, 5).forEach((p) => console.log(`  MISSING: ${p.proprietary_name} (${p.proper_name})`));
}

// Validate: reference_product_bla points to a real product in the dataset
console.log('\n--- Reference Integrity ---');
const allBLAs = new Set(data.map((p) => p.bla_number));
let brokenLinks = 0;
for (const p of allBioAndInter) {
  if (p.reference_product_bla && !allBLAs.has(p.reference_product_bla)) {
    console.log(`  BROKEN: ${p.proprietary_name} -> BLA ${p.reference_product_bla}`);
    brokenLinks++;
  }
}
console.log('Broken reference links:', brokenLinks);

// Core name grouping: groups with both reference and biosimilar
console.log('\n--- Core Name Groups (ref + biosimilar) ---');
const grouped = {};
data.forEach((p) => {
  if (!grouped[p.core_name]) grouped[p.core_name] = [];
  grouped[p.core_name].push(p);
});
const mixedGroups = Object.entries(grouped)
  .filter(([, prods]) => prods.some((p) => p.is_reference_product) && prods.some((p) => p.is_biosimilar))
  .sort((a, b) => b[1].length - a[1].length);
console.log('Core names with both ref + biosimilar:', mixedGroups.length);
mixedGroups.slice(0, 8).forEach(([name, prods]) => {
  const r = prods.filter((p) => p.is_reference_product).length;
  const b = prods.filter((p) => p.is_biosimilar && !p.is_interchangeable).length;
  const i = prods.filter((p) => p.is_interchangeable).length;
  console.log(`  ${name}: ${r} ref, ${b} biosim, ${i} inter (${prods.length} total)`);
});

// Required fields check
console.log('\n--- Required Fields ---');
const required = ['bla_number', 'proprietary_name', 'proper_name', 'core_name', 'license_type'];
for (const field of required) {
  const missing = data.filter((p) => !p[field]).length;
  console.log(`  ${field}: ${missing === 0 ? 'OK' : missing + ' MISSING'}`);
}

// Date format check
console.log('\n--- Date Format ---');
const datesOk = data.filter((p) => p.approval_date && /^\d{4}-\d{2}-\d{2}$/.test(p.approval_date)).length;
const datesNull = data.filter((p) => !p.approval_date).length;
const datesBad = data.length - datesOk - datesNull;
console.log(`  Valid ISO dates: ${datesOk}`);
console.log(`  Null: ${datesNull}`);
console.log(`  Malformed: ${datesBad}`);

console.log('\n=== VALIDATION COMPLETE ===');
