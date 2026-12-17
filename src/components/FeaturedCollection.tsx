import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { FEATURED_COLLECTION_BANNER } from '../data/products';
import { ImageWithFallback } from './ImageWithFallback';

export function FeaturedCollection() {
  return (
    <section
      aria-labelledby="featured-collection-heading"
      className="mx-auto max-w-[1360px] px-6 pb-20 lg:px-12 lg:pb-28"
    >
      <div className="relative overflow-hidden bg-[#111111]">
        <div className="relative min-h-[420px] w-full sm:min-h-0 sm:aspect-[16/8] lg:aspect-[16/7]">
          <ImageWithFallback
            src={FEATURED_COLLECTION_BANNER.image}
            alt={FEATURED_COLLECTION_BANNER.imageAlt}
            fallbackLabel="The Monochrome Edit"
            className="absolute inset-0 h-full w-full object-cover object-center"
          />

          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/45 to-black/15"
          />

          <div className="relative z-10 flex min-h-[420px] flex-col justify-end p-6 sm:absolute sm:inset-0 sm:min-h-0 sm:justify-center sm:p-12 lg:p-16">
            <div className="max-w-xl">
              <p className="text-xs font-medium uppercase tracking-[0.2em] text-[#E8E0D5]">
                {FEATURED_COLLECTION_BANNER.kicker}
              </p>
              <h2
                id="featured-collection-heading"
                className="mt-3 font-display text-3xl font-normal leading-[1.08] text-[#FFFFFF] text-balance sm:text-4xl lg:text-5xl"
              >
                {FEATURED_COLLECTION_BANNER.heading}
              </h2>
              <p className="mt-4 max-w-md text-sm leading-relaxed text-[#E8E0D5] sm:text-base">
                {FEATURED_COLLECTION_BANNER.description}
              </p>
              <div className="mt-7">
                <Link
                  to={FEATURED_COLLECTION_BANNER.ctaPath}
                  className="inline-flex min-h-[44px] items-center gap-3 border border-[#FFFFFF] bg-[#FFFFFF] px-7 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-[#111111] transition-transform duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-0.5 hover:bg-[#F7F4EF] whitespace-nowrap shrink-0"
                >
                  <span>{FEATURED_COLLECTION_BANNER.ctaLabel}</span>
                  <ArrowRight className="h-4 w-4" strokeWidth={1.6} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
