import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { CATEGORIES } from '../data/categories';
import { ImageWithFallback } from './ImageWithFallback';

export function CategoryGrid() {
  return (
    <section
      aria-labelledby="shop-by-category-heading"
      className="mx-auto max-w-[1360px] px-6 py-20 lg:px-12 lg:py-24"
    >
      <div className="flex flex-col justify-between gap-4 border-b border-[#DFD8CE] pb-6 sm:flex-row sm:items-end">
        <div>
          <p className="text-xs font-medium uppercase tracking-[0.18em] text-[#6B655E]">
            Curated Wardrobes
          </p>
          <h2
            id="shop-by-category-heading"
            className="mt-2 font-display text-3xl font-normal tracking-tight text-[#111111] sm:text-4xl"
          >
            Shop by Category
          </h2>
        </div>
        <p className="max-w-sm text-sm leading-relaxed text-[#6B655E]">
          Explore seasonal essentials across menswear, womenswear, and handcrafted
          leather goods.
        </p>
      </div>

      <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3 lg:gap-8">
        {CATEGORIES.map((category) => (
          <Link
            key={category.id}
            to={category.path}
            className="group relative block overflow-hidden bg-[#EDE7DD]"
          >
            <div className="aspect-[3/4] w-full overflow-hidden">
              <ImageWithFallback
                src={category.image}
                alt={category.imageAlt}
                fallbackLabel={category.name}
                className="h-full w-full object-cover object-center transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"
              />
            </div>

            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent"
            />

            <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-6 lg:p-8">
              <div>
                <p className="text-xs font-medium uppercase tracking-[0.16em] text-[#E8E0D5]">
                  {category.subtitle}
                </p>
                <h3 className="mt-1 font-display text-2xl font-normal text-[#FFFFFF] sm:text-3xl">
                  {category.name}
                </h3>
              </div>
              <span className="flex h-10 w-10 items-center justify-center border border-white/40 text-[#FFFFFF] transition-transform duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                <ArrowUpRight className="h-4 w-4" strokeWidth={1.6} />
              </span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
