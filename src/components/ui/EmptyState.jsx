import { PurpleBlob } from './PurpleBlob';

/**
 * @param {{ title?: string, message?: string }} props
 */
export function EmptyState({
  title = 'No results found',
  message = 'Try a different search term or adjust your filters.',
}) {
  return (
    <div className="flex flex-col items-center justify-center py-16 px-4">
      <PurpleBlob variant="light" size={160} className="mb-8 opacity-80" />
      <h2 className="text-xl font-semibold text-stone-700 mb-2">{title}</h2>
      <p className="text-stone-500 text-center max-w-md">{message}</p>
    </div>
  );
}
