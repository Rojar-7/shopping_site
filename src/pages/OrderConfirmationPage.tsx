import { Link, useParams } from 'react-router-dom';
import { CheckCircle2, Info } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { ImageWithFallback } from '../components/ImageWithFallback';

export function OrderConfirmationPage() {
  const { orderId } = useParams<{ orderId: string }>();
  const { getOrderById, orders } = useStore();

  const order = orderId ? getOrderById(orderId) : orders[0];

  if (!order) {
    return (
      <div className="mx-auto max-w-[1360px] px-4 py-24 text-center sm:px-6 lg:px-12">
        <p className="text-xs uppercase tracking-[0.18em] text-[#6B655E]">
          Order Lookup
        </p>
        <h1 className="mt-3 font-display text-4xl font-normal text-[#111111]">
          Order record not found
        </h1>
        <p className="mx-auto mt-3 max-w-md text-sm text-[#6B655E]">
          We could not locate that simulated order in your browser storage.
        </p>
        <Link
          to="/"
          className="mt-8 inline-flex min-h-[44px] items-center justify-center bg-[#111111] px-7 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-[#FFFFFF] transition-colors hover:bg-[#262626]"
        >
          Continue Shopping
        </Link>
      </div>
    );
  }

  const formattedDate = new Date(order.createdAt).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  return (
    <div className="mx-auto max-w-[960px] px-4 py-12 sm:px-6 lg:px-12 lg:py-20">
      {/* Confirmation Header */}
      <div className="border-b border-[#DFD8CE] pb-8 text-center">
        <div className="mx-auto flex h-14 w-14 items-center justify-center border border-[#111111] bg-[#FFFFFF]">
          <CheckCircle2 className="h-7 w-7 text-[#111111]" strokeWidth={1.5} />
        </div>

        <p className="mt-5 text-xs font-medium uppercase tracking-[0.18em] text-[#6B655E]">
          Confirmation Receipt · {formattedDate}
        </p>
        <h1 className="mt-2 font-display text-4xl font-normal text-[#111111] sm:text-5xl">
          Order Placed Successfully!
        </h1>
        <p className="mt-3 text-sm text-[#6B655E]">
          Thank you, <strong className="text-[#111111]">{order.customer.fullName}</strong>.
          Your order reference is{' '}
          <span className="tabular-nums font-semibold text-[#111111]">
            {order.orderId}
          </span>
          .
        </p>
      </div>

      {/* Simulation Notice */}
      <div className="mt-6 flex items-start gap-3 border border-[#DFD8CE] bg-[#FFFFFF] px-4 py-3.5 text-xs leading-relaxed text-[#6B655E]">
        <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#111111]" strokeWidth={1.6} />
        <p>
          This order is a simulated frontend demonstration saved in your
          browser&apos;s LocalStorage. No real payment has been charged and no
          physical shipment will occur.
        </p>
      </div>

      {/* Customer, Delivery, and Payment Details */}
      <div className="mt-8 grid grid-cols-1 gap-6 border border-[#DFD8CE] bg-[#FFFFFF] p-6 sm:grid-cols-3 sm:p-8">
        <div>
          <h2 className="font-sans text-xs font-semibold uppercase tracking-[0.14em] text-[#6B655E]">
            Customer
          </h2>
          <p className="mt-2 text-sm font-medium text-[#111111]">
            {order.customer.fullName}
          </p>
          <p className="mt-1 text-xs text-[#6B655E]">{order.customer.email}</p>
          <p className="mt-0.5 text-xs text-[#6B655E]">{order.customer.phone}</p>
        </div>

        <div>
          <h2 className="font-sans text-xs font-semibold uppercase tracking-[0.14em] text-[#6B655E]">
            Delivery Address
          </h2>
          <address className="mt-2 text-sm not-italic leading-relaxed text-[#111111]">
            {order.shippingAddress.street}
            <br />
            {order.shippingAddress.city}, {order.shippingAddress.state}{' '}
            {order.shippingAddress.pinCode}
            <br />
            {order.shippingAddress.country}
          </address>
        </div>

        <div>
          <h2 className="font-sans text-xs font-semibold uppercase tracking-[0.14em] text-[#6B655E]">
            Payment & Reference
          </h2>
          <p className="mt-2 text-sm font-medium text-[#111111]">
            {order.paymentMethod}
          </p>
          <p className="tabular-nums mt-1 text-xs text-[#6B655E]">
            Order ID: {order.orderId}
          </p>
        </div>
      </div>

      {/* Ordered Products */}
      <div className="mt-8 border border-[#DFD8CE] bg-[#FFFFFF] p-6 sm:p-8">
        <h2 className="border-b border-[#DFD8CE] pb-4 font-display text-2xl font-normal text-[#111111]">
          Ordered Pieces
        </h2>

        <ul className="divide-y divide-[#DFD8CE]">
          {order.items.map((item) => (
            <li
              key={`${item.productId}-${item.size}-${item.color}`}
              className="flex gap-4 py-5"
            >
              <div className="h-24 w-20 shrink-0 overflow-hidden bg-[#EDE7DD]">
                <ImageWithFallback
                  src={item.image}
                  alt={item.imageAlt}
                  className={`h-full w-full object-cover ${item.imagePosition ?? 'object-center'}`}
                />
              </div>

              <div className="flex flex-1 flex-col justify-between sm:flex-row sm:items-center">
                <div>
                  <p className="text-xs uppercase tracking-[0.12em] text-[#6B655E]">
                    {item.category}
                  </p>
                  <p className="mt-0.5 text-sm font-medium text-[#111111]">
                    {item.name}
                  </p>
                  <p className="mt-1 text-xs text-[#6B655E]">
                    Size {item.size} · {item.color} · Qty {item.quantity} × $
                    {item.unitPrice.toLocaleString('en-US')}
                  </p>
                </div>

                <p className="tabular-nums mt-2 text-sm font-medium text-[#111111] sm:mt-0">
                  ${item.lineTotal.toLocaleString('en-US')}
                </p>
              </div>
            </li>
          ))}
        </ul>

        <div className="mt-4 space-y-2.5 border-t border-[#DFD8CE] pt-5 text-sm">
          <div className="flex justify-between">
            <span className="text-[#6B655E]">Subtotal</span>
            <span className="tabular-nums font-medium text-[#111111]">
              ${order.subtotal.toLocaleString('en-US')}
            </span>
          </div>
          <div className="flex justify-between">
            <span className="text-[#6B655E]">Express Shipping</span>
            <span className="tabular-nums font-medium text-[#111111]">
              {order.shippingFee === 0
                ? 'Complimentary ($0)'
                : `$${order.shippingFee.toLocaleString('en-US')}`}
            </span>
          </div>
          <div className="flex items-baseline justify-between border-t border-[#DFD8CE] pt-3">
            <span className="text-sm font-semibold uppercase tracking-[0.12em] text-[#111111]">
              Final Amount
            </span>
            <span className="tabular-nums text-xl font-semibold text-[#111111]">
              ${order.total.toLocaleString('en-US')}
            </span>
          </div>
        </div>
      </div>

      {/* Continue Shopping CTA */}
      <div className="mt-10 flex justify-center">
        <Link
          to="/"
          className="inline-flex min-h-[48px] items-center justify-center bg-[#111111] px-8 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-[#FFFFFF] transition-colors hover:bg-[#262626]"
        >
          Continue Shopping
        </Link>
      </div>
    </div>
  );
}
