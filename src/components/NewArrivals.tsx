import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { PRODUCTS } from '../data/products';
import { ProductCard } from './ProductCard';

export function NewArrivals() {
  const newArrivals = PRODUCTS.filter((product) => product.isNewArrival).slice(0, 4);

  return (
    <section
      aria-labelledby="new-arrivals-heading"
      className="mx-auto max-w-[1360px] px-6 pb-20 pt-4 lg:px-12 lg:pb-24"
    >
      <div className="flex flex-col justify-between gap-4 border-b border-[#DFD8CE] pb-6 sm:flex-row sm:items-end">
        <div>
          <p className="text-xs font-medium uppercase tracking-[0.18em] text-[#6B655E]">
            Seasonal Releases
          </p>
          <h2
            id="new-arrivals-heading"
            className="mt-2 font-display text-3xl font-normal tracking-tight text-[#111111] sm:text-4xl"
          >
            New Arrivals
          </h2>
        </div>

        <Link
          to="/collection"
          className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#111111] transition-opacity hover:opacity-65 whitespace-nowrap shrink-0"
        >
          <span>View All Pieces</span>
          <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.6} />
        </Link>
      </div>

      <div className="mt-10 grid grid-cols-1 gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-4 lg:gap-x-8">
        {newArrivals.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  );
}
