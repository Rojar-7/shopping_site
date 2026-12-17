import { useNavigate } from 'react-router-dom';
import type { CategorySlug } from '../data/categories';
import { COLOR_SWATCHES } from '../data/products';

export type PriceRangeKey = 'all' | 'under-300' | '300-500' | '500-plus';

export interface FilterState {
  priceRange: PriceRangeKey;
  size: string;
  color: string;
}

interface ProductFiltersProps {
  activeCategory: CategorySlug | 'collection';
  filters: FilterState;
  availableSizes: string[];
  availableColors: string[];
  onFilterChange: (next: FilterState) => void;
  onReset: () => void;
  activeFilterCount: number;
}

const CATEGORY_OPTIONS: Array<{
  id: CategorySlug | 'collection';
  label: string;
  path: string;
}> = [
  { id: 'collection', label: 'All Pieces', path: '/collection' },
  { id: 'men', label: 'Men', path: '/men' },
  { id: 'women', label: 'Women', path: '/women' },
  { id: 'accessories', label: 'Accessories', path: '/accessories' },
];

const PRICE_OPTIONS: Array<{ key: PriceRangeKey; label: string }> = [
  { key: 'all', label: 'All Prices' },
  { key: 'under-300', label: 'Under $300' },
  { key: '300-500', label: '$300 – $500' },
  { key: '500-plus', label: '$500+' },
];

export function ProductFilters({
  activeCategory,
  filters,
  availableSizes,
  availableColors,
  onFilterChange,
  onReset,
  activeFilterCount,
}: ProductFiltersProps) {
  const navigate = useNavigate();

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between border-b border-[#DFD8CE] pb-3">
        <h2 className="font-sans text-xs font-semibold uppercase tracking-[0.16em] text-[#111111]">
          Refine Selection
        </h2>
        {activeFilterCount > 0 && (
          <button
            type="button"
            onClick={onReset}
            className="text-xs font-medium text-[#6B655E] underline underline-offset-4 transition-colors hover:text-[#111111]"
          >
            Clear All
          </button>
        )}
      </div>

      {/* Category Filter */}
      <div>
        <h3 className="font-sans text-xs font-semibold uppercase tracking-[0.14em] text-[#6B655E]">
          Category
        </h3>
        <ul className="mt-3 space-y-1.5">
          {CATEGORY_OPTIONS.map((option) => {
            const isSelected = activeCategory === option.id;
            return (
              <li key={option.id}>
                <button
                  type="button"
                  onClick={() => navigate(option.path)}
                  aria-current={isSelected ? 'page' : undefined}
                  className={`flex w-full items-center justify-between py-1.5 text-left text-sm transition-colors ${
                    isSelected
                      ? 'font-semibold text-[#111111]'
                      : 'text-[#6B655E] hover:text-[#111111]'
                  }`}
                >
                  <span>{option.label}</span>
                  {isSelected && (
                    <span
                      aria-hidden="true"
                      className="h-[1px] w-4 bg-[#111111]"
                    />
                  )}
                </button>
              </li>
            );
          })}
        </ul>
      </div>

      {/* Price Range Filter */}
      <div className="border-t border-[#DFD8CE] pt-6">
        <h3 className="font-sans text-xs font-semibold uppercase tracking-[0.14em] text-[#6B655E]">
          Price Range
        </h3>
        <ul className="mt-3 space-y-2">
          {PRICE_OPTIONS.map((option) => {
            const isSelected = filters.priceRange === option.key;
            return (
              <li key={option.key}>
                <button
                  type="button"
                  onClick={() =>
                    onFilterChange({ ...filters, priceRange: option.key })
                  }
                  aria-pressed={isSelected}
                  className={`flex w-full items-center gap-3 py-1 text-left text-sm transition-colors ${
                    isSelected
                      ? 'font-semibold text-[#111111]'
                      : 'text-[#6B655E] hover:text-[#111111]'
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className={`flex h-3.5 w-3.5 items-center justify-center border ${
                      isSelected
                        ? 'border-[#111111] bg-[#111111]'
                        : 'border-[#A39D94] bg-transparent'
                    }`}
                  >
                    {isSelected && <span className="h-1.5 w-1.5 bg-[#FFFFFF]" />}
                  </span>
                  <span>{option.label}</span>
                </button>
              </li>
            );
          })}
        </ul>
      </div>

      {/* Size Filter */}
      <div className="border-t border-[#DFD8CE] pt-6">
        <div className="flex items-center justify-between">
          <h3 className="font-sans text-xs font-semibold uppercase tracking-[0.14em] text-[#6B655E]">
            Size
          </h3>
          {filters.size !== 'all' && (
            <button
              type="button"
              onClick={() => onFilterChange({ ...filters, size: 'all' })}
              className="text-xs text-[#6B655E] hover:text-[#111111]"
            >
              Reset
            </button>
          )}
        </div>
        <div className="mt-3 grid grid-cols-3 gap-2">
          {availableSizes.map((size) => {
            const isSelected = filters.size === size;
            return (
              <button
                key={size}
                type="button"
                onClick={() =>
                  onFilterChange({
                    ...filters,
                    size: isSelected ? 'all' : size,
                  })
                }
                aria-pressed={isSelected}
                className={`min-h-[38px] border px-2 py-1.5 text-xs font-medium transition-colors whitespace-nowrap truncate ${
                  isSelected
                    ? 'border-[#111111] bg-[#111111] text-[#FFFFFF]'
                    : 'border-[#DFD8CE] bg-[#FFFFFF] text-[#111111] hover:border-[#111111]'
                }`}
              >
                {size}
              </button>
            );
          })}
        </div>
      </div>

      {/* Color Filter */}
      <div className="border-t border-[#DFD8CE] pt-6">
        <div className="flex items-center justify-between">
          <h3 className="font-sans text-xs font-semibold uppercase tracking-[0.14em] text-[#6B655E]">
            Color
          </h3>
          {filters.color !== 'all' && (
            <button
              type="button"
              onClick={() => onFilterChange({ ...filters, color: 'all' })}
              className="text-xs text-[#6B655E] hover:text-[#111111]"
            >
              Reset
            </button>
          )}
        </div>
        <ul className="mt-3 space-y-2">
          {availableColors.map((color) => {
            const isSelected = filters.color === color;
            const hex = COLOR_SWATCHES[color] ?? '#D6CBBF';
            return (
              <li key={color}>
                <button
                  type="button"
                  onClick={() =>
                    onFilterChange({
                      ...filters,
                      color: isSelected ? 'all' : color,
                    })
                  }
                  aria-pressed={isSelected}
                  className={`flex w-full items-center gap-3 py-1 text-left text-sm transition-colors ${
                    isSelected
                      ? 'font-semibold text-[#111111]'
                      : 'text-[#6B655E] hover:text-[#111111]'
                  }`}
                >
                  <span
                    aria-hidden="true"
                    style={{ backgroundColor: hex }}
                    className={`h-4 w-4 shrink-0 border ${
                      isSelected
                        ? 'border-[#111111] ring-1 ring-[#111111] ring-offset-1 ring-offset-[#F7F4EF]'
                        : 'border-[#DFD8CE]'
                    }`}
                  />
                  <span>{color}</span>
                </button>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}
