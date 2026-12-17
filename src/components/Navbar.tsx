import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Heart, Menu, Search, ShoppingBag, X } from 'lucide-react';
import { useStore } from '../context/StoreContext';

const NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'Men', to: '/men' },
  { label: 'Women', to: '/women' },
  { label: 'Accessories', to: '/accessories' },
];

export function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { cartCount, wishlistCount, openCart, openSearch } = useStore();

  return (
    <header className="sticky top-0 z-40 w-full border-b border-[#DFD8CE] bg-[#F7F4EF]/95 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-[1360px] items-center justify-between gap-3 px-4 sm:gap-6 sm:px-6 lg:gap-8 lg:px-12">
        {/* Zone 1: Single-element brand wordmark */}
        <Link
          to="/"
          onClick={() => setMobileMenuOpen(false)}
          className="font-display text-xl font-semibold tracking-[0.2em] text-[#111111] whitespace-nowrap shrink-0 sm:text-2xl sm:tracking-[0.22em]"
        >
          VOGUE
        </Link>

        {/* Zone 2: Clean single-line navigation links */}
        <nav
          aria-label="Primary Navigation"
          className="hidden md:flex items-center gap-8"
        >
          {NAV_LINKS.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === '/'}
              className={({ isActive }) =>
                `relative py-1 text-sm font-medium tracking-[0.04em] transition-colors duration-200 whitespace-nowrap shrink-0 ${
                  isActive
                    ? 'text-[#111111] after:absolute after:bottom-0 after:left-0 after:h-[1px] after:w-full after:bg-[#111111]'
                    : 'text-[#6B655E] hover:text-[#111111]'
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        {/* Zone 3: Utility action controls */}
        <div className="flex items-center gap-1 sm:gap-2 shrink-0">
          <button
            type="button"
            onClick={openSearch}
            aria-label="Search catalog"
            className="flex h-10 w-10 items-center justify-center text-[#111111] transition-opacity duration-200 hover:opacity-65"
          >
            <Search className="h-[18px] w-[18px]" strokeWidth={1.6} />
          </button>

          <Link
            to="/wishlist"
            aria-label={`Wishlist (${wishlistCount} saved items)`}
            className="relative flex h-10 min-w-[40px] items-center justify-center gap-1.5 px-2 text-[#111111] transition-opacity duration-200 hover:opacity-65"
          >
            <Heart className="h-[18px] w-[18px]" strokeWidth={1.6} />
            <span className="tabular-nums text-xs font-medium text-[#111111]">
              {wishlistCount}
            </span>
          </Link>

          <button
            type="button"
            onClick={openCart}
            aria-label={`Shopping bag (${cartCount} items)`}
            className="relative flex h-10 min-w-[40px] items-center justify-center gap-1.5 px-2 text-[#111111] transition-opacity duration-200 hover:opacity-65"
          >
            <ShoppingBag className="h-[18px] w-[18px]" strokeWidth={1.6} />
            <span className="tabular-nums text-xs font-medium text-[#111111]">
              {cartCount}
            </span>
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            className="flex h-10 w-10 items-center justify-center text-[#111111] md:hidden"
          >
            {mobileMenuOpen ? (
              <X className="h-5 w-5" strokeWidth={1.6} />
            ) : (
              <Menu className="h-5 w-5" strokeWidth={1.6} />
            )}
          </button>
        </div>
      </div>

      {/* Responsive Mobile Menu */}
      {mobileMenuOpen && (
        <div className="border-t border-[#DFD8CE] bg-[#F7F4EF] px-6 py-6 md:hidden">
          <nav aria-label="Mobile Navigation" className="flex flex-col gap-4">
            {NAV_LINKS.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === '/'}
                onClick={() => setMobileMenuOpen(false)}
                className={({ isActive }) =>
                  `py-1.5 text-base font-medium tracking-[0.04em] transition-colors ${
                    isActive ? 'text-[#111111]' : 'text-[#6B655E] hover:text-[#111111]'
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
            <div className="mt-2 space-y-2 border-t border-[#DFD8CE] pt-4">
              <Link
                to="/collection"
                onClick={() => setMobileMenuOpen(false)}
                className="block py-1.5 text-sm font-medium text-[#111111]"
              >
                The Monochrome Edit
              </Link>
              <Link
                to="/cart"
                onClick={() => setMobileMenuOpen(false)}
                className="block py-1.5 text-sm font-medium text-[#111111]"
              >
                Shopping Bag ({cartCount})
              </Link>
              <Link
                to="/wishlist"
                onClick={() => setMobileMenuOpen(false)}
                className="block py-1.5 text-sm font-medium text-[#111111]"
              >
                Wishlist ({wishlistCount})
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
