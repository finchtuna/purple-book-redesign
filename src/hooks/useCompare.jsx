import { createContext, useContext, useReducer, useMemo } from 'react';
import { productsByBla } from '../data/products';

const MAX_COMPARE = 4;

const CompareContext = createContext(null);

function compareReducer(state, action) {
  switch (action.type) {
    case 'ADD':
      if (state.length >= MAX_COMPARE || state.includes(action.bla))
        return state;
      return [...state, action.bla];
    case 'REMOVE':
      return state.filter((bla) => bla !== action.bla);
    case 'TOGGLE':
      if (state.includes(action.bla))
        return state.filter((bla) => bla !== action.bla);
      if (state.length >= MAX_COMPARE) return state;
      return [...state, action.bla];
    case 'CLEAR':
      return [];
    default:
      return state;
  }
}

/**
 * @param {{ children: import('react').ReactNode }} props
 */
export function CompareProvider({ children }) {
  const [selected, dispatch] = useReducer(compareReducer, []);

  const value = useMemo(() => {
    const selectedProducts = selected
      .map((bla) => productsByBla.get(bla))
      .filter(Boolean);

    return {
      selected,
      selectedProducts,
      count: selected.length,
      isFull: selected.length >= MAX_COMPARE,
      add: (bla) => dispatch({ type: 'ADD', bla }),
      remove: (bla) => dispatch({ type: 'REMOVE', bla }),
      toggle: (bla) => dispatch({ type: 'TOGGLE', bla }),
      clear: () => dispatch({ type: 'CLEAR' }),
      isSelected: (bla) => selected.includes(bla),
      MAX_COMPARE,
    };
  }, [selected]);

  return (
    <CompareContext.Provider value={value}>{children}</CompareContext.Provider>
  );
}

// eslint-disable-next-line react-refresh/only-export-components
export function useCompare() {
  const context = useContext(CompareContext);
  if (!context) {
    throw new Error('useCompare must be used within a CompareProvider');
  }
  return context;
}
