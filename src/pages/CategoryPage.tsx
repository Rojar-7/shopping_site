import { useEffect, useMemo, useState } from 'react';
import { SlidersHorizontal, X } from 'lucide-react';
import { CATEGORIES, type CategorySlug } from '../data/categories';
import { PRODUCTS } from '../data/products';
import { ProductCard } from '../components/ProductCard';
import {
  ProductFilters,
  type FilterState,
  type PriceRangeKey,
} from '../components/ProductFilters';

interface CategoryPageProps {
  category?: CategorySlug | 'collection';
}

type SortOrder = 'featured' | 'price-asc' | 'price-desc' | 'newest';

const INITIAL_FILTERS: FilterState = {
  priceRange: 'all',
  size: 'all',
  color: 'all',
};

function matchesPriceRange(price: number, range: PriceRangeKey): boolean {
  switch (range) {
    case 'under-300':
      return price < 300;
    case '300-500':
      return price >= 300 && price <= 500;
    case '500-plus':
      return price > 500;
    default:
      return true;
  }
}

export function CategoryPage({ category = 'collection' }: CategoryPageProps) {
  const [filters, setFilters] = useState<FilterState>(INITIAL_FILTERS);
  const [sortOrder, setSortOrder] = useState<SortOrder>('featured');
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  // Reset size/color filters when switching between categories so incompatible options don't hide products
  useEffect(() => {
    setFilters(INITIAL_FILTERS);
    setMobileFiltersOpen(false);
  }, [category]);

  const categoryMeta = CATEGORIES.find((c) => c.id === category);

  const title = categoryMeta ? categoryMeta.name : 'The Monochrome Edit';
  const subtitle = categoryMeta ? categoryMeta.subtitle : 'Full Collection';
  const description = categoryMeta
    ? categoryMeta.description
    : 'A complete curation of architectural coats, tailored knitwear, and structured leather goods from the current season.';

  const categoryProducts = useMemo(() => {
    return category === 'collection'
      ? PRODUCTS
      : PRODUCTS.filter((product) => product.categorySlug === category);
  }, [category]);

  const availableSizes = useMemo(() => {
    const sizeSet = new Set<string>();
    categoryProducts.forEach((product) => {
      product.sizes.forEach((size) => sizeSet.add(size));
    });
    const order = ['XS', 'S', 'M', 'L', 'XL', 'XXL', '39', '40', '41', '42', '43', 'One Size'];
    return Array.from(sizeSet).sort((a, b) => {
      const idxA = order.indexOf(a);
      const idxB = order.indexOf(b);
      if (idxA === -1 && idxB === -1) return a.localeCompare(b);
      if (idxA === -1) return 1;
      if (idxB === -1) return -1;
      return idxA - idxB;
    });
  }, [categoryProducts]);

  const availableColors = useMemo(() => {
    const colorSet = new Set<string>();
    categoryProducts.forEach((product) => {
      product.colors.forEach((c) => colorSet.add(c));
    });
    return Array.from(colorSet).sort();
  }, [categoryProducts]);

  const filteredAndSortedProducts = useMemo(() => {
    const filtered = categoryProducts.filter((product) => {
      if (!matchesPriceRange(product.price, filters.priceRange)) return false;
      if (filters.size !== 'all' && !product.sizes.includes(filters.size)) {
        return false;
      }
      if (filters.color !== 'all' && !product.colors.includes(filters.color)) {
        return false;
      }
      return true;
    });

    if (sortOrder === 'price-asc') {
      return [...filtered].sort((a, b) => a.price - b.price);
    }
    if (sortOrder === 'price-desc') {
      return [...filtered].sort((a, b) => b.price - a.price);
    }
    if (sortOrder === 'newest') {
      return [...filtered].sort((a, b) => b.arrivalOrder - a.arrivalOrder);
    }
    return filtered;
  }, [categoryProducts, filters, sortOrder]);

  const activeFilterCount =
    (filters.priceRange !== 'all' ? 1 : 0) +
    (filters.size !== 'all' ? 1 : 0) +
    (filters.color !== 'all' ? 1 : 0);

  const handleResetFilters = () => {
    setFilters(INITIAL_FILTERS);
  };

  return (
    <div className="mx-auto max-w-[1360px] px-4 py-10 sm:px-6 lg:px-12 lg:py-16">
      {/* Category Header */}
      <div className="flex flex-col justify-between gap-6 border-b border-[#DFD8CE] pb-8 md:flex-row md:items-end">
        <div className="max-w-xl">
          <p className="text-xs font-medium uppercase tracking-[0.18em] text-[#6B655E]">
            {subtitle}
          </p>
          <h1 className="mt-2 font-display text-4xl font-normal tracking-tight text-[#111111] sm:text-5xl">
            {title}
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-[#6B655E] sm:text-base">
            {description}
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 md:justify-end shrink-0">
          <span className="tabular-nums text-xs uppercase tracking-[0.14em] text-[#6B655E]">
            {filteredAndSortedProducts.length}{' '}
            {filteredAndSortedProducts.length === 1 ? 'Product' : 'Products'}
          </span>

          <div className="flex items-center gap-3">
            {/* Mobile Filter Trigger */}
            <button
              type="button"
              onClick={() => setMobileFiltersOpen((prev) => !prev)}
              aria-expanded={mobileFiltersOpen}
              className="inline-flex min-h-[40px] items-center gap-2 border border-[#DFD8CE] bg-[#FFFFFF] px-3.5 py-2 text-xs font-medium uppercase tracking-[0.12em] text-[#111111] transition-colors hover:border-[#111111] lg:hidden whitespace-nowrap"
            >
              <SlidersHorizontal className="h-3.5 w-3.5" strokeWidth={1.6} />
              <span>
                Filters{activeFilterCount > 0 ? ` (${activeFilterCount})` : ''}
              </span>
            </button>

            {/* Sorting Dropdown */}
            <label className="flex items-center gap-2 text-xs text-[#6B655E]">
              <span className="hidden uppercase tracking-[0.12em] sm:inline">
                Sort:
              </span>
              <select
                value={sortOrder}
                onChange={(e) => setSortOrder(e.target.value as SortOrder)}
                aria-label="Sort products"
                className="min-h-[40px] border border-[#DFD8CE] bg-[#FFFFFF] px-3 py-2 text-xs font-medium text-[#111111] focus:border-[#111111] focus:outline-none"
              >
                <option value="featured">Featured</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="newest">Newest Arrivals</option>
              </select>
            </label>
          </div>
        </div>
      </div>

      {/* Collapsible Mobile Filter Panel */}
      {mobileFiltersOpen && (
        <div className="mt-6 border border-[#DFD8CE] bg-[#FFFFFF] p-6 lg:hidden">
          <div className="mb-4 flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[#111111]">
              Filters
            </span>
            <button
              type="button"
              onClick={() => setMobileFiltersOpen(false)}
              aria-label="Close filters"
              className="flex h-8 w-8 items-center justify-center text-[#111111]"
            >
              <X className="h-4 w-4" strokeWidth={1.6} />
            </button>
          </div>
          <ProductFilters
            activeCategory={category}
            filters={filters}
            availableSizes={availableSizes}
            availableColors={availableColors}
            onFilterChange={setFilters}
            onReset={handleResetFilters}
            activeFilterCount={activeFilterCount}
          />
        </div>
      )}

      {/* Main Content: Left Filter Sidebar + Responsive Product Grid */}
      <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-[240px_1fr] lg:gap-12">
        <aside className="hidden lg:block">
          <div className="sticky top-24">
            <ProductFilters
              activeCategory={category}
              filters={filters}
              availableSizes={availableSizes}
              availableColors={availableColors}
              onFilterChange={setFilters}
              onReset={handleResetFilters}
              activeFilterCount={activeFilterCount}
            />
          </div>
        </aside>

        <div>
          {filteredAndSortedProducts.length === 0 ? (
            <div className="border border-[#DFD8CE] bg-[#FFFFFF] px-6 py-20 text-center">
              <p className="font-display text-3xl font-normal text-[#111111]">
                No pieces match your filters
              </p>
              <p className="mx-auto mt-3 max-w-md text-sm text-[#6B655E]">
                Try adjusting your price range, size, or color selection to view
                more items from {title}.
              </p>
              <button
                type="button"
                onClick={handleResetFilters}
                className="mt-7 inline-flex min-h-[44px] items-center justify-center bg-[#111111] px-7 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-[#FFFFFF] transition-colors hover:bg-[#262626]"
              >
                Reset All Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-x-4 gap-y-8 sm:gap-x-6 md:grid-cols-3 lg:gap-x-8 lg:gap-y-12">
              {filteredAndSortedProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
