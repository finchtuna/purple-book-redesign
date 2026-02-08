import { motion } from 'framer-motion';
import { SearchBar } from '../components/search/SearchBar';
import { PurpleBlob } from '../components/ui/PurpleBlob';
import { ProductTypePipeline } from '../components/ui/ProductTypePipeline';

const pageTransition = {
  initial: { opacity: 0, y: 8 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.25, ease: 'easeOut' },
};

export default function Home() {
  return (
    <motion.div
      {...pageTransition}
      className="relative flex flex-col items-center justify-center px-4 py-16 sm:py-28 overflow-hidden"
    >
      {/* Decorative blobs */}
      <div className="pointer-events-none absolute -left-16 -top-8 opacity-20 sm:opacity-30">
        <PurpleBlob variant="light" size={280} />
      </div>
      <div className="pointer-events-none absolute -bottom-12 -right-20 opacity-15 sm:opacity-25">
        <PurpleBlob variant="dark" size={220} />
      </div>
      <div className="pointer-events-none absolute right-4 top-8 opacity-10 sm:opacity-20">
        <PurpleBlob variant="default" size={120} />
      </div>

      {/* Content */}
      <div className="relative z-10 flex w-full max-w-2xl flex-col items-center">
        <h1 className="mb-3 text-center text-3xl font-bold text-violet-900 sm:text-5xl">
          Purple Book
        </h1>
        <p className="mb-6 max-w-xl text-center text-base text-stone-500 sm:mb-8 sm:text-lg">
          Explore FDA-licensed biological products, biosimilars, and
          interchangeables.
        </p>
        <div className="w-full">
          <SearchBar autoFocus size="large" />
        </div>
        <p className="mt-4 text-center text-sm text-stone-400">
          Search by product name, proper name, BLA number, or applicant
        </p>

        <div className="mt-12 w-full sm:mt-16">
          <h2 className="mb-6 text-center text-lg font-semibold text-violet-900 sm:text-xl">
            What is the Purple Book?
          </h2>
          <ProductTypePipeline />
        </div>
      </div>
    </motion.div>
  );
}
