export function Footer() {
  return (
    <footer className="bg-white border-t border-stone-200 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <p className="text-stone-400 text-sm text-center">
          Portfolio demonstration &mdash; not an official FDA product. Data from{' '}
          <a
            href="https://purplebooksearch.fda.gov"
            target="_blank"
            rel="noopener noreferrer"
            className="text-violet-600 hover:underline"
          >
            FDA Purple Book
          </a>
          .
        </p>
      </div>
    </footer>
  );
}
