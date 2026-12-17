import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  Check,
  ChevronDown,
  Heart,
  Minus,
  Plus,
  RotateCcw,
  ShoppingBag,
  Truck,
} from 'lucide-react';
import {
  CLOTHING_SIZE_SCALE,
  COLOR_SWATCHES,
  PRODUCTS,
} from '../data/products';
import { useStore } from '../context/StoreContext';
import { ProductGallery } from '../components/ProductGallery';
import { ProductCard } from '../components/ProductCard';

export function ProductDetailPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const product = PRODUCTS.find((item) => item.id === id);

  const { addToCart, isWishlisted, toggleWishlist } = useStore();

  const [selectedSize, setSelectedSize] = useState<string>('');
  const [selectedColor, setSelectedColor] = useState<string>('');
  const [quantity, setQuantity] = useState<number>(1);
  const [activeImageIndex, setActiveImageIndex] = useState<number>(0);
  const [sizeError, setSizeError] = useState<boolean>(false);
  const [addedBanner, setAddedBanner] = useState<{
    size: string;
    color: string;
    quantity: number;
  } | null>(null);
  const [openAccordion, setOpenAccordion] = useState<'product' | 'shipping'>(
    'product'
  );

  // Reset selections cleanly whenever navigating to a different product or refreshing
  useEffect(() => {
    if (!product) return;
    const isSingleOneSize =
      product.sizes.length === 1 && product.sizes[0] === 'One Size';
    setSelectedSize(isSingleOneSize ? 'One Size' : '');
    setSelectedColor(product.color);
    setQuantity(1);
    setActiveImageIndex(0);
    setSizeError(false);
    setAddedBanner(null);
  }, [product?.id]);

  if (!product) {
    return (
      <div className="mx-auto max-w-[1360px] px-6 py-24 text-center lg:px-12">
        <p className="text-xs uppercase tracking-[0.18em] text-[#6B655E]">404</p>
        <h1 className="mt-3 font-display text-4xl text-[#111111]">
          Piece not found
        </h1>
        <p className="mt-3 text-sm text-[#6B655E]">
          This garment may belong to an archived season.
        </p>
        <Link
          to="/collection"
          className="mt-8 inline-flex min-h-[44px] items-center gap-2 bg-[#111111] px-6 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-[#FFFFFF]"
        >
          Return to Collection
        </Link>
      </div>
    );
  }

  const isClothing =
    product.categorySlug === 'men' || product.categorySlug === 'women';
  const displayedSizeOptions = isClothing
    ? [...CLOTHING_SIZE_SCALE]
    : product.sizes;

  const saved = isWishlisted(product.id);

  // "You May Also Like": prioritize same category, then round out up to 4 related pieces
  const sameCategoryRelated = PRODUCTS.filter(
    (item) => item.id !== product.id && item.categorySlug === product.categorySlug
  );
  const crossCategoryRelated = PRODUCTS.filter(
    (item) => item.id !== product.id && item.categorySlug !== product.categorySlug
  );
  const relatedProducts = [...sameCategoryRelated, ...crossCategoryRelated].slice(
    0,
    4
  );

  const handleSelectColor = (color: string) => {
    setSelectedColor(color);
    // Update gallery image if color-specific image exists
    const colorImageSrc = product.colorImages?.[color];
    if (colorImageSrc) {
      const matchIndex = product.galleryImages.findIndex(
        (img) => img.colorTag === color || img.src === colorImageSrc
      );
      if (matchIndex !== -1) {
        setActiveImageIndex(matchIndex);
      }
    }
  };

  const handleSelectSize = (size: string) => {
    if (!product.sizes.includes(size)) return;
    setSelectedSize(size);
    setSizeError(false);
  };

  const validateAndGetSelection = (): { size: string; color: string } | null => {
    if (!selectedSize) {
      setSizeError(true);
      return null;
    }
    return {
      size: selectedSize,
      color: selectedColor || product.color,
    };
  };

  const handleAddToCart = () => {
    const selection = validateAndGetSelection();
    if (!selection) return;

    addToCart(product.id, selection.size, quantity, selection.color, false);
    setAddedBanner({
      size: selection.size,
      color: selection.color,
      quantity,
    });
  };

  const handleBuyNow = () => {
    const selection = validateAndGetSelection();
    if (!selection) return;

    addToCart(product.id, selection.size, quantity, selection.color, false);
    navigate('/cart');
  };

  return (
    <div className="mx-auto max-w-[1360px] px-4 py-8 sm:px-6 lg:px-12 lg:py-14">
      {/* Breadcrumb Navigation */}
      <nav
        aria-label="Breadcrumb"
        className="flex items-center gap-2 text-xs uppercase tracking-[0.14em] text-[#6B655E]"
      >
        <Link
          to={`/${product.categorySlug}`}
          className="inline-flex items-center gap-1.5 transition-colors hover:text-[#111111]"
        >
          <ArrowLeft className="h-3.5 w-3.5" strokeWidth={1.6} />
          <span>{product.category}</span>
        </Link>
        <span aria-hidden="true">/</span>
        <span className="truncate text-[#111111]">{product.name}</span>
      </nav>

      {/* Main Contiguous Product Module */}
      <div className="mt-8 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14">
        {/* Left: Image Gallery */}
        <div className="lg:col-span-7">
          <ProductGallery
            images={product.galleryImages}
            activeIndex={activeImageIndex}
            onSelectIndex={setActiveImageIndex}
            productName={product.name}
          />
        </div>

        {/* Right: Product Details & Purchase Controls */}
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-24">
            {/* Category & Availability */}
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2 text-xs uppercase tracking-[0.14em] text-[#6B655E]">
                <span>{product.category}</span>
                <span aria-hidden="true">·</span>
                <span>{product.subcategory}</span>
              </div>
              <span className="text-xs font-medium text-[#111111]">
                {product.inStock ? product.availabilityLabel : 'Out of Stock'}
              </span>
            </div>

            {/* Product Title & Price */}
            <h1 className="mt-3 font-display text-3xl font-normal leading-tight text-[#111111] sm:text-4xl">
              {product.name}
            </h1>

            <p className="tabular-nums mt-3 text-xl font-medium text-[#111111]">
              ${product.price.toLocaleString('en-US')}
            </p>

            {/* Description */}
            <p className="mt-5 text-sm leading-relaxed text-[#262626]">
              {product.description}
            </p>

            {/* Color Selection */}
            <div className="mt-7 border-t border-[#DFD8CE] pt-6">
              <div className="flex items-center justify-between text-xs uppercase tracking-[0.14em]">
                <span className="font-semibold text-[#111111]">Color</span>
                <span className="text-[#6B655E]">{selectedColor}</span>
              </div>

              <div className="mt-3 flex flex-wrap gap-3">
                {product.colors.map((colorName) => {
                  const isSelected = selectedColor === colorName;
                  const hex = COLOR_SWATCHES[colorName] ?? '#D6CBBF';
                  return (
                    <button
                      key={colorName}
                      type="button"
                      onClick={() => handleSelectColor(colorName)}
                      aria-pressed={isSelected}
                      aria-label={`Select color ${colorName}`}
                      className={`inline-flex min-h-[40px] items-center gap-2.5 border px-3.5 py-2 text-xs font-medium transition-colors ${
                        isSelected
                          ? 'border-[#111111] bg-[#FFFFFF] text-[#111111]'
                          : 'border-[#DFD8CE] bg-transparent text-[#6B655E] hover:border-[#111111] hover:text-[#111111]'
                      }`}
                    >
                      <span
                        aria-hidden="true"
                        style={{ backgroundColor: hex }}
                        className={`h-4 w-4 shrink-0 border ${
                          isSelected ? 'border-[#111111]' : 'border-[#DFD8CE]'
                        }`}
                      />
                      <span>{colorName}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Size Selection */}
            <div className="mt-6">
              <div className="flex items-center justify-between text-xs uppercase tracking-[0.14em]">
                <span className="font-semibold text-[#111111]">Size</span>
                <span
                  className={
                    sizeError ? 'font-medium text-[#991B1B]' : 'text-[#6B655E]'
                  }
                >
                  {selectedSize ? `Selected: ${selectedSize}` : 'Select a size'}
                </span>
              </div>

              <div
                role="group"
                aria-label="Available sizes"
                className={`mt-3 grid gap-2 ${
                  displayedSizeOptions.length <= 2
                    ? 'grid-cols-2'
                    : displayedSizeOptions.length <= 4
                      ? 'grid-cols-4'
                      : 'grid-cols-3 sm:grid-cols-6'
                }`}
              >
                {displayedSizeOptions.map((size) => {
                  const isAvailable = product.sizes.includes(size);
                  const isSelected = selectedSize === size;

                  return (
                    <button
                      key={size}
                      type="button"
                      disabled={!isAvailable}
                      onClick={() => handleSelectSize(size)}
                      aria-pressed={isSelected}
                      aria-disabled={!isAvailable}
                      className={`relative min-h-[44px] border px-2 py-2 text-xs font-medium uppercase tracking-[0.1em] transition-colors whitespace-nowrap ${
                        !isAvailable
                          ? 'cursor-not-allowed border-[#E5E0D8] bg-[#EDE7DD]/50 text-[#A39D94] line-through'
                          : isSelected
                            ? 'border-[#111111] bg-[#111111] text-[#FFFFFF]'
                            : sizeError
                              ? 'border-[#991B1B]/60 bg-[#FFFFFF] text-[#111111] hover:border-[#111111]'
                              : 'border-[#DFD8CE] bg-[#FFFFFF] text-[#111111] hover:border-[#111111]'
                      }`}
                    >
                      {size}
                    </button>
                  );
                })}
              </div>

              {sizeError && (
                <p
                  role="alert"
                  className="mt-2 text-xs font-medium text-[#991B1B]"
                >
                  Please select an available size before adding this piece to your
                  bag.
                </p>
              )}
            </div>

            {/* Quantity Selector */}
            <div className="mt-6">
              <span className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#111111]">
                Quantity
              </span>
              <div className="mt-3 inline-flex items-center border border-[#DFD8CE] bg-[#FFFFFF]">
                <button
                  type="button"
                  disabled={quantity <= 1}
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  aria-label="Decrease quantity"
                  className="flex h-11 w-11 items-center justify-center text-[#111111] transition-colors hover:bg-[#EDE7DD] disabled:cursor-not-allowed disabled:opacity-35"
                >
                  <Minus className="h-3.5 w-3.5" strokeWidth={1.6} />
                </button>
                <span
                  aria-live="polite"
                  className="tabular-nums w-12 text-center text-sm font-medium text-[#111111]"
                >
                  {quantity}
                </span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => q + 1)}
                  aria-label="Increase quantity"
                  className="flex h-11 w-11 items-center justify-center text-[#111111] transition-colors hover:bg-[#EDE7DD]"
                >
                  <Plus className="h-3.5 w-3.5" strokeWidth={1.6} />
                </button>
              </div>
            </div>

            {/* Shopping Actions */}
            <div className="mt-8 space-y-3">
              <div className="flex flex-col gap-3 sm:flex-row">
                <button
                  type="button"
                  onClick={handleAddToCart}
                  disabled={!product.inStock}
                  className="inline-flex min-h-[48px] flex-1 items-center justify-center gap-2.5 bg-[#111111] px-6 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-[#FFFFFF] transition-colors hover:bg-[#262626] disabled:cursor-not-allowed disabled:opacity-50"
                >
                  <ShoppingBag className="h-4 w-4" strokeWidth={1.6} />
                  <span>Add to Cart</span>
                </button>

                <button
                  type="button"
                  onClick={() => toggleWishlist(product.id)}
                  aria-label={
                    saved
                      ? `Remove ${product.name} from wishlist`
                      : `Save ${product.name} to wishlist`
                  }
                  aria-pressed={saved}
                  className={`inline-flex min-h-[48px] items-center justify-center gap-2 border px-5 py-3 text-xs font-semibold uppercase tracking-[0.14em] transition-colors ${
                    saved
                      ? 'border-[#111111] bg-[#EDE7DD] text-[#111111]'
                      : 'border-[#DFD8CE] bg-[#FFFFFF] text-[#111111] hover:border-[#111111]'
                  }`}
                >
                  <Heart
                    className="h-4 w-4"
                    strokeWidth={1.6}
                    fill={saved ? 'currentColor' : 'none'}
                  />
                  <span>{saved ? 'Saved' : 'Add to Wishlist'}</span>
                </button>
              </div>

              <button
                type="button"
                onClick={handleBuyNow}
                disabled={!product.inStock}
                className="inline-flex min-h-[48px] w-full items-center justify-center border border-[#111111] bg-transparent px-6 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-[#111111] transition-colors hover:bg-[#111111] hover:text-[#FFFFFF] disabled:cursor-not-allowed disabled:opacity-50"
              >
                Buy Now
              </button>
            </div>

            {/* Success Notification */}
            {addedBanner && (
              <div
                role="status"
                aria-live="polite"
                className="mt-4 flex flex-col gap-2 border border-[#111111] bg-[#FFFFFF] p-4 sm:flex-row sm:items-center sm:justify-between"
              >
                <div className="flex items-start gap-2.5 text-xs text-[#111111]">
                  <Check
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#111111]"
                    strokeWidth={1.8}
                  />
                  <div>
                    <p className="font-semibold">Added to Shopping Bag</p>
                    <p className="mt-0.5 text-[#6B655E]">
                      {product.name} · Size {addedBanner.size} ·{' '}
                      {addedBanner.color} · Qty {addedBanner.quantity}
                    </p>
                  </div>
                </div>
                <Link
                  to="/cart"
                  className="text-xs font-semibold uppercase tracking-[0.14em] text-[#111111] underline underline-offset-4 whitespace-nowrap shrink-0"
                >
                  View Cart
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Additional Product & Shipping Information */}
      <section
        aria-label="Product and Shipping Information"
        className="mt-20 border-t border-[#DFD8CE] pt-12"
      >
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:gap-14">
          {/* Product Information Panel */}
          <div className="border-b border-[#DFD8CE] pb-6 md:border-b-0">
            <button
              type="button"
              onClick={() =>
                setOpenAccordion((prev) =>
                  prev === 'product' ? 'shipping' : 'product'
                )
              }
              aria-expanded={openAccordion === 'product'}
              className="flex w-full items-center justify-between text-left md:cursor-default"
            >
              <h2 className="font-display text-2xl font-normal text-[#111111]">
                Product Information
              </h2>
              <ChevronDown
                className={`h-4 w-4 text-[#6B655E] transition-transform md:hidden ${
                  openAccordion === 'product' ? 'rotate-180' : ''
                }`}
              />
            </button>

            <div
              className={`mt-5 space-y-4 text-sm text-[#262626] ${
                openAccordion === 'product' ? 'block' : 'hidden md:block'
              }`}
            >
              <div className="flex justify-between gap-4 border-b border-[#DFD8CE]/70 pb-3">
                <span className="text-[#6B655E]">Composition</span>
                <span className="text-right font-medium text-[#111111]">
                  {product.fabric}
                </span>
              </div>
              <div className="flex justify-between gap-4 border-b border-[#DFD8CE]/70 pb-3">
                <span className="text-[#6B655E]">Fit & Dimensions</span>
                <span className="max-w-xs text-right text-[#111111]">
                  {product.fitNotes}
                </span>
              </div>
              <div>
                <p className="text-[#6B655E]">Garment Care</p>
                <ul className="mt-2 space-y-1 text-[#111111]">
                  {product.careInstructions.map((step) => (
                    <li key={step}>· {step}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Shipping & Return Information Panel */}
          <div className="border-b border-[#DFD8CE] pb-6 md:border-b-0">
            <button
              type="button"
              onClick={() =>
                setOpenAccordion((prev) =>
                  prev === 'shipping' ? 'product' : 'shipping'
                )
              }
              aria-expanded={openAccordion === 'shipping'}
              className="flex w-full items-center justify-between text-left md:cursor-default"
            >
              <h2 className="font-display text-2xl font-normal text-[#111111]">
                Shipping & Returns
              </h2>
              <ChevronDown
                className={`h-4 w-4 text-[#6B655E] transition-transform md:hidden ${
                  openAccordion === 'shipping' ? 'rotate-180' : ''
                }`}
              />
            </button>

            <div
              className={`mt-5 space-y-5 text-sm text-[#262626] ${
                openAccordion === 'shipping' ? 'block' : 'hidden md:block'
              }`}
            >
              <div className="flex items-start gap-3">
                <Truck
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#111111]"
                  strokeWidth={1.6}
                />
                <div>
                  <p className="font-medium text-[#111111]">
                    Complimentary Express Delivery
                  </p>
                  <p className="mt-1 leading-relaxed text-[#6B655E]">
                    Orders are dispatched in signature archival garment bags
                    within 1–2 business days with tracked courier delivery.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <RotateCcw
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#111111]"
                  strokeWidth={1.6}
                />
                <div>
                  <p className="font-medium text-[#111111]">
                    30-Day Complimentary Returns & Exchanges
                  </p>
                  <p className="mt-1 leading-relaxed text-[#6B655E]">
                    Unworn items with original tags attached may be returned or
                    exchanged for an alternate size within 30 days of delivery.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* You May Also Like Section */}
      {relatedProducts.length > 0 && (
        <section
          aria-labelledby="you-may-also-like-heading"
          className="mt-20 border-t border-[#DFD8CE] pt-14"
        >
          <div className="flex flex-col gap-3 border-b border-[#DFD8CE] pb-5 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-medium uppercase tracking-[0.18em] text-[#6B655E]">
                Curated Pairings
              </p>
              <h2
                id="you-may-also-like-heading"
                className="mt-2 font-display text-3xl font-normal text-[#111111]"
              >
                You May Also Like
              </h2>
            </div>
            <Link
              to={`/${product.categorySlug}`}
              className="text-xs font-semibold uppercase tracking-[0.14em] text-[#111111] transition-opacity hover:opacity-65 whitespace-nowrap"
            >
              View All {product.category}
            </Link>
          </div>

          <div className="mt-8 grid grid-cols-2 gap-x-4 gap-y-8 sm:gap-x-6 lg:grid-cols-4 lg:gap-x-8">
            {relatedProducts.map((item) => (
              <ProductCard key={item.id} product={item} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
