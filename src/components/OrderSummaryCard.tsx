import { Link } from 'react-router-dom';
import {
  FREE_SHIPPING_THRESHOLD,
  type CartItem,
} from '../context/StoreContext';
import type { Product } from '../data/products';
import { ImageWithFallback } from './ImageWithFallback';

interface OrderSummaryCardProps {
  items: Array<CartItem & { product: Product }>;
  subtotal: number;
  shippingFee: number;
  total: number;
}

export function OrderSummaryCard({
  items,
  subtotal,
  shippingFee,
  total,
}: OrderSummaryCardProps) {
  return (
    <div className="border border-[#DFD8CE] bg-[#FFFFFF] p-6 lg:p-8">
      <div className="flex items-baseline justify-between border-b border-[#DFD8CE] pb-4">
        <h2 className="font-display text-2xl font-normal text-[#111111]">
          Order Summary
        </h2>
        <Link
          to="/cart"
          className="text-xs font-medium uppercase tracking-[0.12em] text-[#6B655E] underline underline-offset-4 hover:text-[#111111]"
        >
          Edit Bag
        </Link>
      </div>

      {/* Cart Items */}
      <ul className="divide-y divide-[#DFD8CE] border-b border-[#DFD8CE]">
        {items.map((item) => {
          const displayImage =
            item.product.colorImages?.[item.color] ?? item.product.image;

          return (
            <li
              key={`${item.productId}-${item.size}-${item.color}`}
              className="flex gap-4 py-4"
            >
              <div className="h-24 w-20 shrink-0 overflow-hidden bg-[#EDE7DD]">
                <ImageWithFallback
                  src={displayImage}
                  alt={item.product.imageAlt}
                  className={`h-full w-full object-cover ${item.product.imagePosition ?? 'object-center'}`}
                />
              </div>

              <div className="flex flex-1 flex-col justify-between">
                <div>
                  <p className="text-sm font-medium text-[#111111]">
                    {item.product.name}
                  </p>
                  <p className="mt-1 text-xs text-[#6B655E]">
                    Size {item.size} · {item.color}
                  </p>
                  <p className="tabular-nums mt-0.5 text-xs text-[#6B655E]">
                    Qty {item.quantity} × $
                    {item.product.price.toLocaleString('en-US')}
                  </p>
                </div>

                <p className="tabular-nums text-right text-sm font-medium text-[#111111]">
                  ${(item.product.price * item.quantity).toLocaleString('en-US')}
                </p>
              </div>
            </li>
          );
        })}
      </ul>

      {/* Totals Breakdown */}
      <div className="mt-5 space-y-3 border-b border-[#DFD8CE] pb-5 text-sm">
        <div className="flex justify-between">
          <span className="text-[#6B655E]">Subtotal</span>
          <span className="tabular-nums font-medium text-[#111111]">
            ${subtotal.toLocaleString('en-US')}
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
        <p className="text-xs text-[#6B655E]">
          Complimentary shipping on orders ${FREE_SHIPPING_THRESHOLD}+; $25 flat
          rate below.
        </p>
      </div>

      <div className="mt-5 flex items-baseline justify-between">
        <span className="text-sm font-semibold uppercase tracking-[0.12em] text-[#111111]">
          Final Total
        </span>
        <span className="tabular-nums text-xl font-semibold text-[#111111]">
          ${total.toLocaleString('en-US')}
        </span>
      </div>
    </div>
  );
}
