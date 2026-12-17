import { Link } from 'react-router-dom';
import { ArrowLeft, Minus, Plus, ShoppingBag, Trash2 } from 'lucide-react';
import {
  FREE_SHIPPING_THRESHOLD,
  useStore,
} from '../context/StoreContext';
import { ImageWithFallback } from '../components/ImageWithFallback';

export function CartPage() {
  const {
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
  const amountToFreeShipping = Math.max(
    0,
    FREE_SHIPPING_THRESHOLD - cartSubtotal
  );

  return (
    <div className="mx-auto max-w-[1360px] px-4 py-10 sm:px-6 lg:px-12 lg:py-16">
      <Link
        to="/collection"
        className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.14em] text-[#6B655E] transition-colors hover:text-[#111111]"
      >
        <ArrowLeft className="h-3.5 w-3.5" strokeWidth={1.6} />
        <span>Continue Shopping</span>
      </Link>

      <div className="mt-6 flex flex-col justify-between gap-4 border-b border-[#DFD8CE] pb-6 sm:flex-row sm:items-end">
        <div>
          <p className="text-xs font-medium uppercase tracking-[0.18em] text-[#6B655E]">
            Your Selection
          </p>
          <h1 className="mt-2 font-display text-4xl font-normal text-[#111111] sm:text-5xl">
            Shopping Bag
          </h1>
        </div>

        <div className="flex items-center gap-6">
          <span className="tabular-nums text-xs uppercase tracking-[0.14em] text-[#6B655E]">
            {cartCount} {cartCount === 1 ? 'Item' : 'Items'}
          </span>
          {items.length > 0 && (
            <button
              type="button"
              onClick={clearCart}
              className="text-xs font-medium uppercase tracking-[0.14em] text-[#6B655E] underline underline-offset-4 transition-colors hover:text-[#111111]"
            >
              Clear Cart
            </button>
          )}
        </div>
      </div>

      {items.length === 0 ? (
        <div className="mx-auto flex max-w-lg flex-col items-center justify-center py-24 text-center">
          <div className="flex h-16 w-16 items-center justify-center border border-[#DFD8CE] bg-[#FFFFFF]">
            <ShoppingBag className="h-7 w-7 text-[#6B655E]" strokeWidth={1.35} />
          </div>
          <h2 className="mt-6 font-display text-3xl font-normal text-[#111111]">
            Your shopping bag is empty
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#6B655E]">
            Explore our Menswear, Womenswear, and Accessories collections to add
            tailored pieces to your bag. Orders over ${FREE_SHIPPING_THRESHOLD}{' '}
            qualify for complimentary express shipping.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link
              to="/collection"
              className="inline-flex min-h-[44px] items-center justify-center bg-[#111111] px-7 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-[#FFFFFF] transition-colors hover:bg-[#262626]"
            >
              Explore Collection
            </Link>
            <Link
              to="/wishlist"
              className="inline-flex min-h-[44px] items-center justify-center border border-[#DFD8CE] bg-[#FFFFFF] px-7 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-[#111111] transition-colors hover:border-[#111111]"
            >
              View Wishlist
            </Link>
          </div>
        </div>
      ) : (
        <div className="mt-10 grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Bag Line Items */}
          <div className="lg:col-span-8">
            <ul className="divide-y divide-[#DFD8CE] border-b border-[#DFD8CE]">
              {items.map((item) => {
                const displayImage =
                  item.product.colorImages?.[item.color] ?? item.product.image;
                const itemSubtotal = item.product.price * item.quantity;

                return (
                  <li
                    key={`${item.productId}-${item.size}-${item.color}`}
                    className="flex gap-4 py-6 first:pt-0 sm:gap-6"
                  >
                    <Link
                      to={`/product/${item.product.id}`}
                      className="h-36 w-28 shrink-0 overflow-hidden bg-[#EDE7DD] sm:h-40 sm:w-32"
                    >
                      <ImageWithFallback
                        src={displayImage}
                        alt={item.product.imageAlt}
                        className={`h-full w-full object-cover ${item.product.imagePosition ?? 'object-center'} transition-transform duration-300 hover:scale-[1.03]`}
                      />
                    </Link>

                    <div className="flex flex-1 flex-col justify-between">
                      <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-start sm:gap-4">
                        <div>
                          <p className="text-xs uppercase tracking-[0.12em] text-[#6B655E]">
                            {item.product.category} · {item.product.subcategory}
                          </p>
                          <h2 className="mt-1 text-base font-medium text-[#111111]">
                            <Link
                              to={`/product/${item.product.id}`}
                              className="hover:underline"
                            >
                              {item.product.name}
                            </Link>
                          </h2>
                          <div className="mt-1.5 flex flex-wrap gap-x-4 gap-y-1 text-xs text-[#6B655E]">
                            <span>Color: {item.color}</span>
                            <span>Size: {item.size}</span>
                            <span className="tabular-nums">
                              Unit Price: ${item.product.price.toLocaleString('en-US')}
                            </span>
                          </div>
                        </div>

                        <div className="text-left sm:text-right shrink-0">
                          <span className="tabular-nums text-base font-medium text-[#111111]">
                            ${itemSubtotal.toLocaleString('en-US')}
                          </span>
                        </div>
                      </div>

                      <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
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
                            className="flex h-9 w-9 items-center justify-center text-[#111111] transition-colors hover:bg-[#EDE7DD] disabled:cursor-not-allowed disabled:opacity-35"
                          >
                            <Minus className="h-3.5 w-3.5" strokeWidth={1.6} />
                          </button>
                          <span
                            aria-label="Quantity"
                            className="tabular-nums w-10 text-center text-xs font-medium text-[#111111]"
                          >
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
                            className="flex h-9 w-9 items-center justify-center text-[#111111] transition-colors hover:bg-[#EDE7DD]"
                          >
                            <Plus className="h-3.5 w-3.5" strokeWidth={1.6} />
                          </button>
                        </div>

                        <button
                          type="button"
                          onClick={() =>
                            removeFromCart(item.productId, item.size, item.color)
                          }
                          className="inline-flex min-h-[36px] items-center gap-1.5 text-xs font-medium text-[#6B655E] transition-colors hover:text-[#111111]"
                        >
                          <Trash2 className="h-3.5 w-3.5" strokeWidth={1.5} />
                          <span>Remove</span>
                        </button>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Order Summary */}
          <aside className="lg:col-span-4">
            <div className="border border-[#DFD8CE] bg-[#FFFFFF] p-6 lg:sticky lg:top-24 lg:p-8">
              <h2 className="font-display text-2xl font-normal text-[#111111]">
                Order Summary
              </h2>

              <div className="mt-6 space-y-3 border-b border-[#DFD8CE] pb-5 text-sm">
                <div className="flex justify-between">
                  <span className="text-[#6B655E]">Subtotal</span>
                  <span className="tabular-nums font-medium text-[#111111]">
                    ${cartSubtotal.toLocaleString('en-US')}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#6B655E]">Express Shipping</span>
                  <span className="tabular-nums font-medium text-[#111111]">
                    {shippingFee === 0
                      ? 'Complimentary ($0)'
                      : `$${shippingFee.toLocaleString('en-US')}`}
                  </span>
                </div>
              </div>

              {/* Shipping Rule Explanation */}
              <p className="mt-4 text-xs leading-relaxed text-[#6B655E]">
                {amountToFreeShipping > 0
                  ? `Add $${amountToFreeShipping.toLocaleString('en-US')} more for complimentary express shipping (free on orders $${FREE_SHIPPING_THRESHOLD}+; $25 flat rate below).`
                  : `Your order qualifies for complimentary express shipping ($${FREE_SHIPPING_THRESHOLD}+ threshold met).`}
              </p>

              <div className="mt-5 flex items-baseline justify-between border-t border-[#DFD8CE] pt-5">
                <span className="text-sm font-semibold uppercase tracking-[0.12em] text-[#111111]">
                  Total
                </span>
                <span className="tabular-nums text-xl font-semibold text-[#111111]">
                  ${cartTotal.toLocaleString('en-US')}
                </span>
              </div>

              <div className="mt-6 space-y-3">
                <Link
                  to="/checkout"
                  className="inline-flex min-h-[48px] w-full items-center justify-center bg-[#111111] px-6 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-[#FFFFFF] transition-colors hover:bg-[#262626]"
                >
                  Proceed to Checkout
                </Link>

                <Link
                  to="/collection"
                  className="inline-flex min-h-[44px] w-full items-center justify-center border border-[#DFD8CE] bg-transparent px-6 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-[#111111] transition-colors hover:border-[#111111]"
                >
                  Continue Shopping
                </Link>
              </div>
            </div>
          </aside>
        </div>
      )}
    </div>
  );
}
