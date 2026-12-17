import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, X } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { PRODUCTS } from '../data/products';
import { ImageWithFallback } from './ImageWithFallback';

export function SearchModal() {
  const { isSearchOpen, closeSearch } = useStore();
  const [query, setQuery] = useState('');

  useEffect(() => {
    if (!isSearchOpen) {
      setQuery('');
      return;
    }
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') closeSearch();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isSearchOpen, closeSearch]);

  const results = useMemo(() => {
    const trimmed = query.trim().toLowerCase();
    if (!trimmed) return PRODUCTS.slice(0, 6);
    return PRODUCTS.filter(
      (product) =>
        product.name.toLowerCase().includes(trimmed) ||
        product.category.toLowerCase().includes(trimmed) ||
        product.subcategory.toLowerCase().includes(trimmed) ||
        product.color.toLowerCase().includes(trimmed) ||
        product.colors.some((c) => c.toLowerCase().includes(trimmed))
    );
  }, [query]);

  if (!isSearchOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center pt-12 sm:pt-20"
      role="dialog"
      aria-modal="true"
      aria-label="Search Catalog"
    >
      <div
        onClick={closeSearch}
        aria-hidden="true"
        className="fixed inset-0 bg-black/50"
      />

      <div className="relative z-10 mx-4 flex max-h-[80vh] w-full max-w-3xl flex-col border border-[#DFD8CE] bg-[#F7F4EF] p-6 shadow-2xl sm:p-8">
        {/* Search Input Row */}
        <div className="flex items-center justify-between border-b border-[#111111] pb-3">
          <div className="flex flex-1 items-center gap-3">
            <Search className="h-4 w-4 text-[#6B655E]" strokeWidth={1.6} />
            <input
              type="search"
              autoFocus
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search by product name or category (e.g. Coat, Men, Accessories)..."
              aria-label="Search fashion pieces"
              className="w-full bg-transparent text-sm text-[#111111] placeholder-[#6B655E] focus:outline-none"
            />
          </div>
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              className="mr-2 text-xs font-medium uppercase tracking-[0.12em] text-[#6B655E] hover:text-[#111111]"
            >
              Clear
            </button>
          )}
          <button
            type="button"
            onClick={closeSearch}
            aria-label="Close search"
            className="flex h-9 w-9 items-center justify-center text-[#111111] hover:opacity-65"
          >
            <X className="h-4 w-4" strokeWidth={1.6} />
          </button>
        </div>

        {/* Results Area */}
        <div className="mt-6 flex-1 overflow-y-auto pr-1">
          <div className="flex items-center justify-between">
            <p className="tabular-nums text-xs font-medium uppercase tracking-[0.16em] text-[#6B655E]">
              {query.trim()
                ? `${results.length} ${results.length === 1 ? 'Product' : 'Products'} Found`
                : 'Curated Suggestions'}
            </p>
            <div className="flex items-center gap-4 text-xs">
              <Link
                to="/men"
                onClick={closeSearch}
                className="text-[#6B655E] hover:text-[#111111]"
              >
                Men
              </Link>
              <Link
                to="/women"
                onClick={closeSearch}
                className="text-[#6B655E] hover:text-[#111111]"
              >
                Women
              </Link>
              <Link
                to="/accessories"
                onClick={closeSearch}
                className="text-[#6B655E] hover:text-[#111111]"
              >
                Accessories
              </Link>
            </div>
          </div>

          {results.length === 0 ? (
            <div className="py-12 text-center">
              <p className="font-display text-2xl text-[#111111]">
                No products found
              </p>
              <p className="mx-auto mt-2 max-w-md text-sm text-[#6B655E]">
                We could not find any pieces matching "{query.trim()}". Try
                searching for Cashmere, Silk, Blazer, Loafers, Men, Women, or
                Accessories.
              </p>
              <button
                type="button"
                onClick={() => setQuery('')}
                className="mt-6 inline-flex min-h-[40px] items-center justify-center border border-[#111111] px-5 py-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#111111] transition-colors hover:bg-[#111111] hover:text-[#FFFFFF]"
              >
                Clear Search
              </button>
            </div>
          ) : (
            <ul className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {results.map((product) => (
                <li key={product.id}>
                  <Link
                    to={`/product/${product.id}`}
                    onClick={closeSearch}
                    className="group flex items-center gap-4 border border-transparent bg-[#FFFFFF]/60 p-2.5 transition-colors hover:border-[#DFD8CE] hover:bg-[#FFFFFF]"
                  >
                    <div className="h-20 w-16 shrink-0 overflow-hidden bg-[#EDE7DD]">
                      <ImageWithFallback
                        src={product.image}
                        alt={product.imageAlt}
                        className={`h-full w-full object-cover ${product.imagePosition ?? 'object-center'}`}
                      />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-[11px] uppercase tracking-[0.12em] text-[#6B655E]">
                        {product.category} · {product.subcategory}
                      </p>
                      <p className="mt-0.5 truncate text-sm font-medium text-[#111111]">
                        {product.name}
                      </p>
                      <p className="tabular-nums mt-1 text-xs font-medium text-[#111111]">
                        ${product.price.toLocaleString('en-US')}
                      </p>
                    </div>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}
