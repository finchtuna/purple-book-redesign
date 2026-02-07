import { Outlet, useLocation } from 'react-router-dom';
import { Header } from './Header';
import { Footer } from './Footer';
import { CompareBar } from '../compare/CompareBar';
import { useCompare } from '../../hooks/useCompare';

export function Layout() {
  const { count } = useCompare();
  const location = useLocation();
  const isComparePage = location.pathname === '/compare';
  const showBar = count > 0 && !isComparePage;

  return (
    <div className="min-h-screen flex flex-col bg-stone-50">
      <div className="bg-amber-50 border-b border-amber-200 px-4 py-2 text-center text-sm text-amber-800">
        Portfolio demonstration &mdash; not an official FDA product
      </div>
      <Header />
      <main className={`flex-1 ${showBar ? 'pb-20' : ''}`}>
        <Outlet />
      </main>
      <Footer />
      {!isComparePage && <CompareBar />}
    </div>
  );
}
