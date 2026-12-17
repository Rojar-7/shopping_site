import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { ImageWithFallback } from './ImageWithFallback';

export function CartDrawer() {
  const {
    isCartOpen,
    closeCart,
    getCartDetails,
    updateCartQuantity,
    removeFromCart,
    clearCart,
    cartSubtotal,
    shippingFee,
    cartTotal,
    cartCount,
  } = useStore();

  const items = getCartDetails();

  useEffect(() => {
    if (!isCartOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') closeCart();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isCartOpen, closeCart]);

  if (!isCartOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-label="Shopping Bag"
    >
      {/* Backdrop */}
      <div
        onClick={closeCart}
        aria-hidden="true"
        className="fixed inset-0 bg-black/45 transition-opacity"
      />

      {/* Drawer Panel */}
      <aside className="relative z-10 flex h-full w-full max-w-md flex-col bg-[#F7F4EF] text-[#111111] shadow-2xl">
        <div className="flex items-center justify-between border-b border-[#DFD8CE] px-6 py-5">
          <div className="flex items-baseline gap-2.5">
            <h2 className="font-display text-2xl font-normal text-[#111111]">
              Shopping Bag
            </h2>
            <span className="tabular-nums text-xs uppercase tracking-[0.14em] text-[#6B655E]">
              ({cartCount})
            </span>
          </div>
          <div className="flex items-center gap-3">
            {items.length > 0 && (
              <button
                type="button"
                onClick={clearCart}
                className="text-xs uppercase tracking-[0.12em] text-[#6B655E] underline underline-offset-4 hover:text-[#111111]"
              >
                Clear
              </button>
            )}
            <button
              type="button"
              onClick={closeCart}
              aria-label="Close shopping bag"
              className="flex h-10 w-10 items-center justify-center text-[#111111] transition-opacity hover:opacity-65"
            >
              <X className="h-5 w-5" strokeWidth={1.6} />
            </button>
          </div>
        </div>

        {/* Cart Items */}
        <div className="flex-1 overflow-y-auto px-6 py-6">
          {items.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center py-16 text-center">
              <ShoppingBag
                className="h-10 w-10 text-[#A39D94]"
                strokeWidth={1.25}
              />
              <p className="mt-4 font-display text-2xl text-[#111111]">
                Your bag is empty
              </p>
              <p className="mt-2 max-w-xs text-sm text-[#6B655E]">
                Explore our curated menswear, womenswear, and leather accessories to
                add pieces to your bag.
              </p>
              <Link
                to="/collection"
                onClick={closeCart}
                className="mt-6 inline-flex min-h-[44px] items-center justify-center bg-[#111111] px-6 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-[#FFFFFF] transition-colors hover:bg-[#262626]"
              >
                Explore Collection
              </Link>
            </div>
          ) : (
            <ul className="divide-y divide-[#DFD8CE]">
              {items.map((item) => {
                const displayImage =
                  item.product.colorImages?.[item.color] ?? item.product.image;

                return (
                  <li
                    key={`${item.productId}-${item.size}-${item.color}`}
                    className="flex gap-4 py-5 first:pt-0"
                  >
                    <Link
                      to={`/product/${item.product.id}`}
                      onClick={closeCart}
                      className="h-28 w-22 shrink-0 overflow-hidden bg-[#EDE7DD]"
                    >
                      <ImageWithFallback
                        src={displayImage}
                        alt={item.product.imageAlt}
                        className={`h-full w-full object-cover ${item.product.imagePosition ?? 'object-center'}`}
                      />
                    </Link>

                    <div className="flex flex-1 flex-col justify-between">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <Link
                            to={`/product/${item.product.id}`}
                            onClick={closeCart}
                            className="text-sm font-medium text-[#111111] hover:underline"
                          >
                            {item.product.name}
                          </Link>
                          <p className="mt-1 text-xs text-[#6B655E]">
                            {item.color} · Size {item.size} · $
                            {item.product.price.toLocaleString('en-US')}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() =>
                            removeFromCart(item.productId, item.size, item.color)
                          }
                          aria-label={`Remove ${item.product.name}`}
                          className="flex h-8 w-8 items-center justify-center text-[#6B655E] transition-colors hover:text-[#111111]"
                        >
                          <Trash2 className="h-4 w-4" strokeWidth={1.5} />
                        </button>
                      </div>

                      <div className="mt-3 flex items-center justify-between">
                        <div className="inline-flex items-center border border-[#DFD8CE] bg-[#FFFFFF]">
                          <button
                            type="button"
                            disabled={item.quantity <= 1}
                            onClick={() =>
                              updateCartQuantity(
                                item.productId,
                                item.size,
                                item.color,
                                -1
                              )
                            }
                            aria-label={`Decrease quantity of ${item.product.name}`}
                            className="flex h-8 w-8 items-center justify-center text-[#111111] hover:bg-[#EDE7DD] disabled:cursor-not-allowed disabled:opacity-35"
                          >
                            <Minus className="h-3.5 w-3.5" strokeWidth={1.6} />
                          </button>
                          <span className="tabular-nums w-8 text-center text-xs font-medium text-[#111111]">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() =>
                              updateCartQuantity(
                                item.productId,
                                item.size,
                                item.color,
                                1
                              )
                            }
                            aria-label={`Increase quantity of ${item.product.name}`}
                            className="flex h-8 w-8 items-center justify-center text-[#111111] hover:bg-[#EDE7DD]"
                          >
                            <Plus className="h-3.5 w-3.5" strokeWidth={1.6} />
                          </button>
                        </div>

                        <span className="tabular-nums text-sm font-medium text-[#111111]">
                          ${(item.product.price * item.quantity).toLocaleString('en-US')}
                        </span>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div className="border-t border-[#DFD8CE] bg-[#FFFFFF] px-6 py-6">
            <div className="space-y-2 text-sm">
              <div className="flex items-center justify-between">
                <span className="text-[#6B655E]">Subtotal</span>
                <span className="tabular-nums font-medium text-[#111111]">
                  ${cartSubtotal.toLocaleString('en-US')}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-[#6B655E]">Express Shipping</span>
                <span className="tabular-nums text-[#111111]">
                  {shippingFee === 0 ? 'Complimentary' : `$${shippingFee}`}
                </span>
              </div>
              <div className="flex items-center justify-between border-t border-[#DFD8CE] pt-2">
                <span className="font-medium text-[#111111]">Total</span>
                <span className="tabular-nums text-base font-semibold text-[#111111]">
                  ${cartTotal.toLocaleString('en-US')}
                </span>
              </div>
            </div>
            <div className="mt-5 flex flex-col gap-2.5">
              <Link
                to="/checkout"
                onClick={closeCart}
                className="inline-flex min-h-[44px] w-full items-center justify-center bg-[#111111] px-6 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-[#FFFFFF] transition-colors hover:bg-[#262626]"
              >
                Proceed to Checkout
              </Link>
              <Link
                to="/cart"
                onClick={closeCart}
                className="inline-flex min-h-[40px] w-full items-center justify-center border border-[#DFD8CE] bg-transparent px-6 py-2 text-xs font-medium uppercase tracking-[0.14em] text-[#111111] transition-colors hover:border-[#111111]"
              >
                View Full Shopping Bag
              </Link>
            </div>
          </div>
        )}
      </aside>
    </div>
  );
}
