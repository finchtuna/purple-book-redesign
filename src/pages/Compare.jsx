import { motion } from 'framer-motion';
import { CompareView } from '../components/compare/CompareView';

export default function Compare() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25, ease: 'easeOut' }}
      className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8"
    >
      <h1 className="text-xl font-bold text-violet-900 mb-4 sm:text-2xl sm:mb-6">
        Compare Products
      </h1>
      <CompareView />
    </motion.div>
  );
}
