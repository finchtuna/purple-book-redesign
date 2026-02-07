import { motion } from 'framer-motion';

const VARIANTS = {
  default: {
    colors: ['#7C3AED', '#8B5CF6'],
    size: 200,
  },
  light: {
    colors: ['#A78BFA', '#C4B5FD'],
    size: 200,
  },
  dark: {
    colors: ['#4C1D95', '#6D28D9'],
    size: 200,
  },
};

const morphPaths = [
  'M44.7,-76.4C58.8,-69.2,71.8,-58.7,79.6,-45.2C87.4,-31.7,90,-15.8,88.5,-0.9C87,14.1,81.4,28.2,73.1,40.5C64.8,52.8,53.8,63.4,40.9,71.8C28,80.3,14,86.7,-0.8,88.1C-15.7,89.5,-31.3,85.9,-44.5,77.8C-57.7,69.7,-68.4,57.1,-76.2,43C-84,28.8,-88.8,14.4,-87.8,0.6C-86.8,-13.2,-80,-26.5,-71.3,-37.7C-62.6,-49,-52,-58.2,-39.8,-66.2C-27.6,-74.3,-13.8,-81.1,1,-82.8C15.8,-84.5,30.7,-83.6,44.7,-76.4Z',
  'M39.5,-67.4C52.9,-60.5,66.8,-52.6,74.8,-40.6C82.8,-28.6,84.9,-12.6,83.2,2.4C81.6,17.3,76.2,31.2,67.2,42.2C58.2,53.2,45.5,61.4,32,68.5C18.5,75.6,4.2,81.7,-10.8,82.4C-25.8,83,-41.5,78.2,-53.2,69C-64.8,59.8,-72.4,46.2,-78.2,31.7C-84,17.2,-88.1,1.7,-85.8,-12.5C-83.4,-26.7,-74.7,-39.7,-63.2,-48.2C-51.7,-56.7,-37.5,-60.7,-24.6,-68C-11.8,-75.2,-0.4,-85.7,8.7,-82.8C17.8,-79.8,26.2,-74.4,39.5,-67.4Z',
  'M47.3,-79.2C61.3,-72.2,72.8,-59.5,79.4,-45C86,-30.5,87.7,-14.2,85.6,1C83.5,16.3,77.6,30.5,69,42.7C60.4,55,49.1,65.3,36,72.7C22.8,80.1,7.8,84.5,-6.3,83.1C-20.5,81.7,-33.7,74.3,-46,65.3C-58.3,56.3,-69.7,45.7,-76.4,32.5C-83,19.2,-85,3.4,-82.7,-11.5C-80.4,-26.4,-73.9,-40.3,-63.5,-49.7C-53,-59.1,-38.6,-64.1,-25.4,-71.8C-12.3,-79.5,-0.4,-89.8,9.8,-88.8C20,-87.8,33.3,-86.2,47.3,-79.2Z',
];

/**
 * @param {{ variant?: 'default' | 'light' | 'dark', size?: number, className?: string }} props
 */
export function PurpleBlob({ variant = 'default', size, className = '' }) {
  const config = VARIANTS[variant] || VARIANTS.default;
  const resolvedSize = size || config.size;

  return (
    <motion.div
      className={`relative ${className}`}
      style={{ width: resolvedSize, height: resolvedSize }}
      animate={{ y: [0, -12, 0], rotate: [0, 3, 0] }}
      transition={{
        duration: 6,
        ease: 'easeInOut',
        repeat: Infinity,
      }}
    >
      <svg
        viewBox="-100 -100 200 200"
        width={resolvedSize}
        height={resolvedSize}
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient
            id={`blob-grad-${variant}`}
            x1="0%"
            y1="0%"
            x2="100%"
            y2="100%"
          >
            <stop offset="0%" stopColor={config.colors[0]} />
            <stop offset="100%" stopColor={config.colors[1]} />
          </linearGradient>
        </defs>
        <motion.path
          fill={`url(#blob-grad-${variant})`}
          animate={{
            d: morphPaths,
          }}
          transition={{
            duration: 8,
            ease: 'easeInOut',
            repeat: Infinity,
            repeatType: 'reverse',
          }}
        />
      </svg>
    </motion.div>
  );
}
