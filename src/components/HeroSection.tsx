import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { HERO_BANNER } from '../data/products';
import { ImageWithFallback } from './ImageWithFallback';

export function HeroSection() {
  return (
    <section
      aria-label="Editorial Hero"
      className="relative w-full overflow-hidden bg-[#111111]"
    >
      <div className="relative h-[74vh] min-h-[520px] max-h-[820px] w-full">
        <ImageWithFallback
          src={HERO_BANNER.image}
          alt={HERO_BANNER.imageAlt}
          fallbackLabel="VOGUE Autumn / Winter Editorial"
          className="h-full w-full object-cover object-center"
        />

        {/* Measured contrast scrim for 4.5:1+ legibility */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/35 to-black/15"
        />

        <div className="absolute inset-0 mx-auto flex max-w-[1360px] flex-col justify-end px-6 pb-12 sm:pb-16 lg:px-12 lg:pb-20">
          <div className="max-w-2xl">
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-[#E8E0D5]">
              {HERO_BANNER.kicker}
            </p>
            <h1 className="mt-3 font-display text-4xl font-normal leading-[1.05] tracking-[-0.01em] text-[#FFFFFF] text-balance sm:text-5xl lg:text-6xl">
              {HERO_BANNER.heading}
            </h1>
            <p className="mt-4 max-w-lg text-sm leading-relaxed text-[#E8E0D5] sm:text-base">
              {HERO_BANNER.description}
            </p>
            <div className="mt-8">
              <Link
                to={HERO_BANNER.ctaPath}
                className="inline-flex min-h-[44px] items-center gap-3 bg-[#FFFFFF] px-7 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-[#111111] transition-transform duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-0.5 hover:bg-[#F7F4EF] whitespace-nowrap shrink-0"
              >
                <span>{HERO_BANNER.ctaLabel}</span>
                <ArrowRight className="h-4 w-4" strokeWidth={1.6} />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
