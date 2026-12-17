import { Link } from 'react-router-dom';

export function Footer() {
  return (
    <footer className="border-t border-[#262626] bg-[#111111] text-[#F7F4EF]">
      <div className="mx-auto max-w-[1360px] px-6 py-16 lg:px-12 lg:py-20">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand Information */}
          <div className="lg:col-span-4">
            <Link
              to="/"
              className="font-display text-2xl font-semibold tracking-[0.22em] text-[#FFFFFF]"
            >
              VOGUE
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#A39D94]">
              Founded on quiet architectural tailoring and tactile natural fibers.
              Designed for enduring wardrobes across Paris, Milan, and New York.
            </p>
          </div>

          {/* Shopping Links */}
          <div className="lg:col-span-3">
            <h3 className="font-sans text-xs font-semibold uppercase tracking-[0.14em] text-[#FFFFFF]">
              Shopping
            </h3>
            <ul className="mt-5 space-y-3 text-sm text-[#A39D94]">
              <li>
                <Link to="/men" className="transition-colors hover:text-[#FFFFFF]">
                  Men
                </Link>
              </li>
              <li>
                <Link to="/women" className="transition-colors hover:text-[#FFFFFF]">
                  Women
                </Link>
              </li>
              <li>
                <Link
                  to="/accessories"
                  className="transition-colors hover:text-[#FFFFFF]"
                >
                  Accessories
                </Link>
              </li>
              <li>
                <Link
                  to="/collection"
                  className="transition-colors hover:text-[#FFFFFF]"
                >
                  The Monochrome Edit
                </Link>
              </li>
              <li>
                <Link
                  to="/wishlist"
                  className="transition-colors hover:text-[#FFFFFF]"
                >
                  Saved Wishlist
                </Link>
              </li>
            </ul>
          </div>

          {/* Customer Support */}
          <div className="lg:col-span-3">
            <h3 className="font-sans text-xs font-semibold uppercase tracking-[0.14em] text-[#FFFFFF]">
              Customer Support
            </h3>
            <ul className="mt-5 space-y-3 text-sm text-[#A39D94]">
              <li>
                <Link
                  to="/collection"
                  className="transition-colors hover:text-[#FFFFFF]"
                >
                  Sizing & Tailoring Guide
                </Link>
              </li>
              <li>
                <Link
                  to="/collection"
                  className="transition-colors hover:text-[#FFFFFF]"
                >
                  Garment & Cashmere Care
                </Link>
              </li>
              <li>
                <a
                  href="mailto:atelier@voguestore.example"
                  className="transition-colors hover:text-[#FFFFFF]"
                >
                  atelier@voguestore.example
                </a>
              </li>
              <li className="text-[#6B655E]">Mon – Fri, 09:00 – 18:00 CET</li>
            </ul>
          </div>

          {/* Social Media Links */}
          <div className="lg:col-span-2">
            <h3 className="font-sans text-xs font-semibold uppercase tracking-[0.14em] text-[#FFFFFF]">
              Follow
            </h3>
            <ul className="mt-5 space-y-3 text-sm text-[#A39D94]">
              <li>
                <a
                  href="#instagram"
                  onClick={(e) => e.preventDefault()}
                  className="transition-colors hover:text-[#FFFFFF]"
                >
                  Instagram
                </a>
              </li>
              <li>
                <a
                  href="#pinterest"
                  onClick={(e) => e.preventDefault()}
                  className="transition-colors hover:text-[#FFFFFF]"
                >
                  Pinterest
                </a>
              </li>
              <li>
                <a
                  href="#journal"
                  onClick={(e) => e.preventDefault()}
                  className="transition-colors hover:text-[#FFFFFF]"
                >
                  Atelier Journal
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-16 flex flex-col items-start justify-between gap-4 border-t border-[#262626] pt-8 text-xs text-[#6B655E] sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} VOGUE – Fashion Store. All rights reserved.</p>
          <p>Curated Editorial E-Commerce</p>
        </div>
      </div>
    </footer>
  );
}
