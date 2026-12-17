import { Link } from 'react-router-dom';
import { Heart } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import type { Product } from '../data/products';
import { ImageWithFallback } from './ImageWithFallback';

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const { isWishlisted, toggleWishlist } = useStore();
  const saved = isWishlisted(product.id);

  return (
    <article className="group flex flex-col bg-transparent transition-transform duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-0.5">
      {/* Image Surface */}
      <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#EDE7DD]">
        <Link
          to={`/product/${product.id}`}
          aria-label={`View ${product.name}`}
          className="block h-full w-full"
        >
          <ImageWithFallback
            src={product.image}
            alt={product.imageAlt}
            fallbackLabel={product.name}
            className={`h-full w-full object-cover ${product.imagePosition ?? 'object-center'} transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]`}
          />
        </Link>

        {/* Add to Wishlist Button */}
        <button
          type="button"
          onClick={() => toggleWishlist(product.id)}
          aria-label={
            saved
              ? `Remove ${product.name} from wishlist`
              : `Add ${product.name} to wishlist`
          }
          aria-pressed={saved}
          className={`absolute right-2.5 top-2.5 flex h-9 w-9 items-center justify-center transition-colors duration-200 sm:right-3 sm:top-3 sm:h-10 sm:w-10 ${
            saved
              ? 'bg-[#111111] text-[#FFFFFF]'
              : 'bg-[#FFFFFF]/90 text-[#111111] hover:bg-[#111111] hover:text-[#FFFFFF]'
          }`}
        >
          <Heart
            className="h-4 w-4"
            strokeWidth={1.6}
            fill={saved ? 'currentColor' : 'none'}
          />
        </button>
      </div>

      {/* Product Metadata (Zero-Pill Discipline) */}
      <div className="mt-3.5 flex flex-1 flex-col justify-between sm:mt-4">
        <div>
          <div className="flex flex-wrap items-center gap-x-1.5 text-[11px] uppercase tracking-[0.12em] text-[#6B655E] sm:text-xs">
            <span>{product.category}</span>
            <span aria-hidden="true">·</span>
            <span>{product.subcategory}</span>
          </div>

          <div className="mt-1.5 flex flex-col gap-0.5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-3">
            <h3 className="font-sans text-sm font-medium leading-snug text-[#111111] truncate sm:text-base">
              <Link
                to={`/product/${product.id}`}
                className="transition-colors hover:text-[#6B655E]"
              >
                {product.name}
              </Link>
            </h3>
            <span className="tabular-nums text-sm font-medium text-[#111111] shrink-0">
              ${product.price.toLocaleString('en-US')}
            </span>
          </div>
        </div>

        <div className="mt-3.5 sm:mt-4">
          <Link
            to={`/product/${product.id}`}
            className="inline-flex min-h-[40px] w-full items-center justify-center border border-[#DFD8CE] bg-transparent px-3 py-2 text-[11px] font-medium uppercase tracking-[0.14em] text-[#111111] transition-colors duration-200 hover:border-[#111111] hover:bg-[#111111] hover:text-[#FFFFFF] whitespace-nowrap sm:px-4 sm:text-xs"
          >
            View Product
          </Link>
        </div>
      </div>
    </article>
  );
}
