import { useCompare } from '../../hooks/useCompare';
import { EmptyState } from '../ui/EmptyState';
import { Badge } from '../ui/Badge';
import { Tooltip } from '../ui/Tooltip';
import { formatDate } from '../../utils/formatters';
import { COMPARE_FIELDS } from '../../utils/constants';

function getBadgeType(product) {
  if (product.is_interchangeable) return 'interchangeable';
  if (product.is_biosimilar) return 'biosimilar';
  return 'reference';
}

function formatCellValue(product, field) {
  const value = product[field.key];
  if (value == null || value === '') return '—';
  if (field.format === 'date') return formatDate(value) || '—';
  if (field.format === 'tooltip')
    return <Tooltip term={value}>{value}</Tooltip>;
  if (field.format === 'boolean') return value ? 'Yes' : 'No';
  return String(value);
}

function valuesAreDifferent(products, key) {
  if (products.length < 2) return false;
  const vals = products.map((p) => String(p[key] ?? ''));
  return !vals.every((v) => v === vals[0]);
}

export function CompareView() {
  const { selectedProducts, count, remove } = useCompare();

  if (count === 0) {
    return (
      <EmptyState
        title="No products to compare"
        message="Add products from search results to compare them side by side."
      />
    );
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full border-collapse">
        <thead>
          <tr>
            <th className="sticky left-0 z-10 bg-stone-50 min-w-[100px] p-2 text-left text-xs font-medium text-stone-500 sm:min-w-[140px] sm:p-3 sm:text-sm" />
            {selectedProducts.map((product) => (
              <th
                key={product.bla_number}
                className="min-w-[160px] p-2 text-left sm:min-w-[200px] sm:p-3"
              >
                <div className="flex flex-col gap-2">
                  <span className="font-semibold text-stone-900">
                    {product.proprietary_name || product.proper_name}
                  </span>
                  <Badge type={getBadgeType(product)} />
                  <button
                    type="button"
                    onClick={() => remove(product.bla_number)}
                    className="self-start text-xs text-stone-400 hover:text-violet-700 transition-colors"
                  >
                    Remove
                  </button>
                </div>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {COMPARE_FIELDS.map((field) => {
            const isDiff = valuesAreDifferent(selectedProducts, field.key);
            return (
              <tr key={field.key} className="border-t border-stone-100">
                <td className="sticky left-0 z-10 bg-stone-50 min-w-[100px] p-2 text-xs font-medium text-stone-500 sm:min-w-[140px] sm:p-3 sm:text-sm">
                  {field.label}
                </td>
                {selectedProducts.map((product) => (
                  <td
                    key={product.bla_number}
                    className={`p-2 text-xs text-stone-900 sm:p-3 sm:text-sm ${isDiff ? 'bg-amber-50' : ''}`}
                  >
                    {formatCellValue(product, field)}
                  </td>
                ))}
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
