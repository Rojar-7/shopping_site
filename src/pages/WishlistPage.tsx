import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Check, Heart, ShoppingBag, Trash2 } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { PRODUCTS } from '../data/products';
import { ImageWithFallback } from '../components/ImageWithFallback';

export function WishlistPage() {
  const { wishlist, toggleWishlist, moveWishlistToCart } = useStore();
  const [movedProductName, setMovedProductName] = useState<string | null>(null);

  const savedProducts = PRODUCTS.filter((product) =>
    wishlist.includes(product.id)
  );

  const handleMoveToCart = (productId: string, productName: string) => {
    moveWishlistToCart(productId);
    setMovedProductName(productName);
  };

  return (
    <div className="mx-auto max-w-[1360px] px-4 py-10 sm:px-6 lg:px-12 lg:py-16">
      <div className="flex flex-col justify-between gap-4 border-b border-[#DFD8CE] pb-6 sm:flex-row sm:items-end">
        <div>
          <p className="text-xs font-medium uppercase tracking-[0.18em] text-[#6B655E]">
            Personal Curation
          </p>
          <h1 className="mt-2 font-display text-4xl font-normal text-[#111111] sm:text-5xl">
            Saved Wishlist
          </h1>
        </div>
        <span className="tabular-nums text-xs uppercase tracking-[0.14em] text-[#6B655E]">
          {savedProducts.length} {savedProducts.length === 1 ? 'Piece' : 'Pieces'}
        </span>
      </div>

      {movedProductName && (
        <div
          role="status"
          aria-live="polite"
          className="mt-6 flex flex-col gap-2 border border-[#111111] bg-[#FFFFFF] p-4 sm:flex-row sm:items-center sm:justify-between"
        >
          <div className="flex items-center gap-2.5 text-xs text-[#111111]">
            <Check className="h-4 w-4 shrink-0" strokeWidth={1.8} />
            <span>
              <strong>{movedProductName}</strong> was moved to your shopping bag.
            </span>
          </div>
          <Link
            to="/cart"
            className="text-xs font-semibold uppercase tracking-[0.14em] text-[#111111] underline underline-offset-4 whitespace-nowrap"
          >
            View Shopping Bag
          </Link>
        </div>
      )}

      {savedProducts.length === 0 ? (
        <div className="mx-auto flex max-w-lg flex-col items-center justify-center py-24 text-center">
          <div className="flex h-16 w-16 items-center justify-center border border-[#DFD8CE] bg-[#FFFFFF]">
            <Heart className="h-7 w-7 text-[#6B655E]" strokeWidth={1.35} />
          </div>
          <h2 className="mt-6 font-display text-3xl font-normal text-[#111111]">
            Your wishlist is empty
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#6B655E]">
            Select the heart icon on any garment or accessory to keep a personal
            edit saved in your browser while you browse.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link
              to="/collection"
              className="inline-flex min-h-[44px] items-center justify-center bg-[#111111] px-7 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-[#FFFFFF] transition-colors hover:bg-[#262626]"
            >
              Explore Collection
            </Link>
            <Link
              to="/women"
              className="inline-flex min-h-[44px] items-center justify-center border border-[#DFD8CE] bg-[#FFFFFF] px-7 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-[#111111] transition-colors hover:border-[#111111]"
            >
              Shop Women
            </Link>
          </div>
        </div>
      ) : (
        <div className="mt-10 grid grid-cols-2 gap-x-4 gap-y-8 sm:gap-x-6 md:grid-cols-3 lg:grid-cols-4 lg:gap-x-8 lg:gap-y-12">
          {savedProducts.map((product) => (
            <article key={product.id} className="group flex flex-col">
              <Link
                to={`/product/${product.id}`}
                className="aspect-[3/4] w-full overflow-hidden bg-[#EDE7DD]"
              >
                <ImageWithFallback
                  src={product.image}
                  alt={product.imageAlt}
                  fallbackLabel={product.name}
                  className={`h-full w-full object-cover ${product.imagePosition ?? 'object-center'} transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]`}
                />
              </Link>

              <div className="mt-3.5 flex flex-1 flex-col justify-between sm:mt-4">
                <div>
                  <p className="text-[11px] uppercase tracking-[0.12em] text-[#6B655E] sm:text-xs">
                    {product.category} · {product.subcategory}
                  </p>
                  <div className="mt-1.5 flex flex-col gap-0.5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-3">
                    <h2 className="truncate text-sm font-medium text-[#111111] sm:text-base">
                      <Link
                        to={`/product/${product.id}`}
                        className="hover:underline"
                      >
                        {product.name}
                      </Link>
                    </h2>
                    <span className="tabular-nums text-sm font-medium text-[#111111] shrink-0">
                      ${product.price.toLocaleString('en-US')}
                    </span>
                  </div>
                </div>

                <div className="mt-4 flex flex-col gap-2">
                  <button
                    type="button"
                    onClick={() => handleMoveToCart(product.id, product.name)}
                    className="inline-flex min-h-[40px] w-full items-center justify-center gap-2 bg-[#111111] px-3 py-2 text-[11px] font-medium uppercase tracking-[0.14em] text-[#FFFFFF] transition-colors hover:bg-[#262626] whitespace-nowrap sm:text-xs"
                  >
                    <ShoppingBag className="h-3.5 w-3.5" strokeWidth={1.6} />
                    <span>Move to Cart</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => toggleWishlist(product.id)}
                    aria-label={`Remove ${product.name} from wishlist`}
                    className="inline-flex min-h-[38px] w-full items-center justify-center gap-1.5 border border-[#DFD8CE] bg-transparent px-3 py-2 text-[11px] font-medium uppercase tracking-[0.12em] text-[#6B655E] transition-colors hover:border-[#111111] hover:text-[#111111] whitespace-nowrap sm:text-xs"
                  >
                    <Trash2 className="h-3.5 w-3.5" strokeWidth={1.5} />
                    <span>Remove</span>
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
