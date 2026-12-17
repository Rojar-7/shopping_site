import { useState, type FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, Info, Lock, ShoppingBag } from 'lucide-react';
import {
  useStore,
  type CustomerInfo,
  type ShippingAddress,
} from '../context/StoreContext';
import { OrderSummaryCard } from '../components/OrderSummaryCard';

interface FormErrors {
  fullName?: string;
  email?: string;
  phone?: string;
  street?: string;
  city?: string;
  state?: string;
  pinCode?: string;
  country?: string;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_REGEX = /^[+]?[\d\s()-]{7,18}$/;
const PIN_REGEX = /^[A-Za-z0-9\s-]{4,10}$/;

export function CheckoutPage() {
  const navigate = useNavigate();
  const {
    getCartDetails,
    cartSubtotal,
    shippingFee,
    cartTotal,
    placeOrder,
  } = useStore();

  const items = getCartDetails();

  const [customer, setCustomer] = useState<CustomerInfo>({
    fullName: '',
    email: '',
    phone: '',
  });

  const [address, setAddress] = useState<ShippingAddress>({
    street: '',
    city: '',
    state: '',
    pinCode: '',
    country: '',
  });

  const [paymentMethod] = useState<'Cash on Delivery'>('Cash on Delivery');
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const validateForm = (): FormErrors => {
    const nextErrors: FormErrors = {};

    if (!customer.fullName.trim() || customer.fullName.trim().length < 2) {
      nextErrors.fullName = 'Please enter your full name.';
    }
    if (!customer.email.trim()) {
      nextErrors.email = 'Email address is required.';
    } else if (!EMAIL_REGEX.test(customer.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    const phoneTrimmed = customer.phone.trim();
    const phoneDigits = phoneTrimmed.replace(/\D/g, '');
    if (!phoneTrimmed) {
      nextErrors.phone = 'Phone number is required.';
    } else if (
      !PHONE_REGEX.test(phoneTrimmed) ||
      phoneDigits.length < 7 ||
      phoneDigits.length > 15
    ) {
      nextErrors.phone = 'Please enter a valid phone number (7–15 digits).';
    }

    if (!address.street.trim()) {
      nextErrors.street = 'House, flat, or street address is required.';
    }
    if (!address.city.trim()) {
      nextErrors.city = 'City is required.';
    }
    if (!address.state.trim()) {
      nextErrors.state = 'State or province is required.';
    }
    const pinTrimmed = address.pinCode.trim();
    const pinAlnum = pinTrimmed.replace(/[\s-]/g, '');
    if (!pinTrimmed) {
      nextErrors.pinCode = 'PIN / Postal code is required.';
    } else if (
      !PIN_REGEX.test(pinTrimmed) ||
      pinAlnum.length < 4 ||
      pinAlnum.length > 10
    ) {
      nextErrors.pinCode = 'Please enter a valid PIN / Postal code (4–10 characters).';
    }
    if (!address.country.trim()) {
      nextErrors.country = 'Country is required.';
    }

    return nextErrors;
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (isSubmitting || items.length === 0) return;

    const validationErrors = validateForm();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setIsSubmitting(true);
    const createdOrder = placeOrder(
      {
        fullName: customer.fullName.trim(),
        email: customer.email.trim(),
        phone: customer.phone.trim(),
      },
      {
        street: address.street.trim(),
        city: address.city.trim(),
        state: address.state.trim(),
        pinCode: address.pinCode.trim(),
        country: address.country.trim(),
      },
      paymentMethod
    );

    if (createdOrder) {
      navigate(`/order-confirmation/${createdOrder.orderId}`, {
        replace: true,
      });
    } else {
      setIsSubmitting(false);
    }
  };

  if (items.length === 0) {
    return (
      <div className="mx-auto max-w-[1360px] px-4 py-20 text-center sm:px-6 lg:px-12">
        <div className="mx-auto flex h-16 w-16 items-center justify-center border border-[#DFD8CE] bg-[#FFFFFF]">
          <ShoppingBag className="h-7 w-7 text-[#6B655E]" strokeWidth={1.35} />
        </div>
        <h1 className="mt-6 font-display text-4xl font-normal text-[#111111]">
          Your bag is empty
        </h1>
        <p className="mx-auto mt-3 max-w-md text-sm text-[#6B655E]">
          Add items to your shopping bag before proceeding to checkout.
        </p>
        <Link
          to="/collection"
          className="mt-8 inline-flex min-h-[44px] items-center justify-center bg-[#111111] px-7 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-[#FFFFFF] transition-colors hover:bg-[#262626]"
        >
          Explore Collection
        </Link>
      </div>
    );
  }

  const inputBaseClass = (hasError?: string) =>
    `mt-1.5 w-full border bg-[#FFFFFF] px-3.5 py-2.5 text-sm text-[#111111] placeholder-[#A39D94] transition-colors focus:outline-none ${
      hasError
        ? 'border-[#991B1B] focus:border-[#991B1B]'
        : 'border-[#DFD8CE] focus:border-[#111111]'
    }`;

  return (
    <div className="mx-auto max-w-[1360px] px-4 py-10 sm:px-6 lg:px-12 lg:py-16">
      <Link
        to="/cart"
        className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.14em] text-[#6B655E] transition-colors hover:text-[#111111]"
      >
        <ArrowLeft className="h-3.5 w-3.5" strokeWidth={1.6} />
        <span>Return to Shopping Bag</span>
      </Link>

      <div className="mt-6 border-b border-[#DFD8CE] pb-6">
        <p className="text-xs font-medium uppercase tracking-[0.18em] text-[#6B655E]">
          VOGUE Atelier
        </p>
        <h1 className="mt-2 font-display text-4xl font-normal text-[#111111] sm:text-5xl">
          Checkout
        </h1>
      </div>

      {/* Simulation Notice */}
      <div className="mt-6 flex items-start gap-3 border border-[#DFD8CE] bg-[#FFFFFF] px-4 py-3.5 text-xs leading-relaxed text-[#6B655E]">
        <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#111111]" strokeWidth={1.6} />
        <p>
          <strong className="font-semibold text-[#111111]">
            Frontend Demonstration:
          </strong>{' '}
          Orders placed here are simulated and stored locally in your browser. No
          real payment or physical delivery is processed.
        </p>
      </div>

      {/* Two-Column Checkout Layout */}
      <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14">
        {/* Left: Checkout Form */}
        <form
          onSubmit={handleSubmit}
          noValidate
          className="space-y-10 lg:col-span-7"
        >
          {/* Customer Information */}
          <section aria-labelledby="customer-info-heading">
            <h2
              id="customer-info-heading"
              className="border-b border-[#DFD8CE] pb-3 font-display text-2xl font-normal text-[#111111]"
            >
              1. Customer Information
            </h2>

            <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <label
                  htmlFor="fullName"
                  className="block text-xs font-medium uppercase tracking-[0.12em] text-[#111111]"
                >
                  Full Name *
                </label>
                <input
                  id="fullName"
                  name="fullName"
                  type="text"
                  autoComplete="name"
                  value={customer.fullName}
                  onChange={(e) => {
                    setCustomer({ ...customer, fullName: e.target.value });
                    if (errors.fullName) setErrors({ ...errors, fullName: undefined });
                  }}
                  placeholder="Elena Vance"
                  className={inputBaseClass(errors.fullName)}
                />
                {errors.fullName && (
                  <p className="mt-1 text-xs text-[#991B1B]">{errors.fullName}</p>
                )}
              </div>

              <div>
                <label
                  htmlFor="email"
                  className="block text-xs font-medium uppercase tracking-[0.12em] text-[#111111]"
                >
                  Email Address *
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  value={customer.email}
                  onChange={(e) => {
                    setCustomer({ ...customer, email: e.target.value });
                    if (errors.email) setErrors({ ...errors, email: undefined });
                  }}
                  placeholder="elena@example.com"
                  className={inputBaseClass(errors.email)}
                />
                {errors.email && (
                  <p className="mt-1 text-xs text-[#991B1B]">{errors.email}</p>
                )}
              </div>

              <div>
                <label
                  htmlFor="phone"
                  className="block text-xs font-medium uppercase tracking-[0.12em] text-[#111111]"
                >
                  Phone Number *
                </label>
                <input
                  id="phone"
                  name="phone"
                  type="tel"
                  autoComplete="tel"
                  value={customer.phone}
                  onChange={(e) => {
                    setCustomer({ ...customer, phone: e.target.value });
                    if (errors.phone) setErrors({ ...errors, phone: undefined });
                  }}
                  placeholder="+1 555 234 5678"
                  className={inputBaseClass(errors.phone)}
                />
                {errors.phone && (
                  <p className="mt-1 text-xs text-[#991B1B]">{errors.phone}</p>
                )}
              </div>
            </div>
          </section>

          {/* Shipping Address */}
          <section aria-labelledby="shipping-address-heading">
            <h2
              id="shipping-address-heading"
              className="border-b border-[#DFD8CE] pb-3 font-display text-2xl font-normal text-[#111111]"
            >
              2. Shipping Address
            </h2>

            <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <label
                  htmlFor="street"
                  className="block text-xs font-medium uppercase tracking-[0.12em] text-[#111111]"
                >
                  House / Flat / Street Address *
                </label>
                <input
                  id="street"
                  name="street"
                  type="text"
                  autoComplete="street-address"
                  value={address.street}
                  onChange={(e) => {
                    setAddress({ ...address, street: e.target.value });
                    if (errors.street) setErrors({ ...errors, street: undefined });
                  }}
                  placeholder="Apartment 4B, 72 Mercer Street"
                  className={inputBaseClass(errors.street)}
                />
                {errors.street && (
                  <p className="mt-1 text-xs text-[#991B1B]">{errors.street}</p>
                )}
              </div>

              <div>
                <label
                  htmlFor="city"
                  className="block text-xs font-medium uppercase tracking-[0.12em] text-[#111111]"
                >
                  City *
                </label>
                <input
                  id="city"
                  name="city"
                  type="text"
                  autoComplete="address-level2"
                  value={address.city}
                  onChange={(e) => {
                    setAddress({ ...address, city: e.target.value });
                    if (errors.city) setErrors({ ...errors, city: undefined });
                  }}
                  placeholder="New York"
                  className={inputBaseClass(errors.city)}
                />
                {errors.city && (
                  <p className="mt-1 text-xs text-[#991B1B]">{errors.city}</p>
                )}
              </div>

              <div>
                <label
                  htmlFor="state"
                  className="block text-xs font-medium uppercase tracking-[0.12em] text-[#111111]"
                >
                  State *
                </label>
                <input
                  id="state"
                  name="state"
                  type="text"
                  autoComplete="address-level1"
                  value={address.state}
                  onChange={(e) => {
                    setAddress({ ...address, state: e.target.value });
                    if (errors.state) setErrors({ ...errors, state: undefined });
                  }}
                  placeholder="NY"
                  className={inputBaseClass(errors.state)}
                />
                {errors.state && (
                  <p className="mt-1 text-xs text-[#991B1B]">{errors.state}</p>
                )}
              </div>

              <div>
                <label
                  htmlFor="pinCode"
                  className="block text-xs font-medium uppercase tracking-[0.12em] text-[#111111]"
                >
                  PIN Code *
                </label>
                <input
                  id="pinCode"
                  name="pinCode"
                  type="text"
                  autoComplete="postal-code"
                  value={address.pinCode}
                  onChange={(e) => {
                    setAddress({ ...address, pinCode: e.target.value });
                    if (errors.pinCode) setErrors({ ...errors, pinCode: undefined });
                  }}
                  placeholder="10012"
                  className={inputBaseClass(errors.pinCode)}
                />
                {errors.pinCode && (
                  <p className="mt-1 text-xs text-[#991B1B]">{errors.pinCode}</p>
                )}
              </div>

              <div>
                <label
                  htmlFor="country"
                  className="block text-xs font-medium uppercase tracking-[0.12em] text-[#111111]"
                >
                  Country *
                </label>
                <input
                  id="country"
                  name="country"
                  type="text"
                  autoComplete="country-name"
                  value={address.country}
                  onChange={(e) => {
                    setAddress({ ...address, country: e.target.value });
                    if (errors.country) setErrors({ ...errors, country: undefined });
                  }}
                  placeholder="United States"
                  className={inputBaseClass(errors.country)}
                />
                {errors.country && (
                  <p className="mt-1 text-xs text-[#991B1B]">{errors.country}</p>
                )}
              </div>
            </div>
          </section>

          {/* Payment Method */}
          <section aria-labelledby="payment-method-heading">
            <h2
              id="payment-method-heading"
              className="border-b border-[#DFD8CE] pb-3 font-display text-2xl font-normal text-[#111111]"
            >
              3. Payment Method
            </h2>

            <div className="mt-6 space-y-3">
              {/* Cash on Delivery */}
              <label className="flex cursor-pointer items-start gap-4 border border-[#111111] bg-[#FFFFFF] p-4">
                <input
                  type="radio"
                  name="paymentMethod"
                  value="Cash on Delivery"
                  checked={paymentMethod === 'Cash on Delivery'}
                  readOnly
                  className="mt-1 h-4 w-4 accent-[#111111]"
                />
                <div>
                  <span className="block text-sm font-semibold text-[#111111]">
                    Cash on Delivery
                  </span>
                  <span className="mt-1 block text-xs leading-relaxed text-[#6B655E]">
                    Pay in person upon simulated order arrival. No online card
                    details are collected.
                  </span>
                </div>
              </label>

              {/* Online Payment (Unavailable) */}
              <div
                aria-disabled="true"
                className="flex cursor-not-allowed items-start gap-4 border border-[#DFD8CE] bg-[#EDE7DD]/60 p-4 opacity-65"
              >
                <input
                  type="radio"
                  name="paymentMethod"
                  value="Online Payment"
                  disabled
                  className="mt-1 h-4 w-4"
                />
                <div className="flex flex-1 flex-col justify-between gap-1 sm:flex-row sm:items-center">
                  <div>
                    <span className="block text-sm font-medium text-[#6B655E]">
                      Online Payment
                    </span>
                    <span className="mt-0.5 block text-xs text-[#6B655E]">
                      Credit, debit, and digital wallets
                    </span>
                  </div>
                  <span className="text-xs font-medium uppercase tracking-[0.12em] text-[#6B655E]">
                    Coming Soon / Unavailable
                  </span>
                </div>
              </div>
            </div>
          </section>

          {/* Submit */}
          <div className="pt-2">
            <button
              type="submit"
              disabled={isSubmitting}
              className="inline-flex min-h-[50px] w-full items-center justify-center gap-2.5 bg-[#111111] px-8 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#FFFFFF] transition-colors hover:bg-[#262626] disabled:cursor-not-allowed disabled:opacity-50"
            >
              <Lock className="h-3.5 w-3.5" strokeWidth={1.6} />
              <span>{isSubmitting ? 'Placing Order...' : 'Place Order'}</span>
            </button>
          </div>
        </form>

        {/* Right: Order Summary */}
        <aside className="lg:col-span-5">
          <div className="lg:sticky lg:top-24">
            <OrderSummaryCard
              items={items}
              subtotal={cartSubtotal}
              shippingFee={shippingFee}
              total={cartTotal}
            />
          </div>
        </aside>
      </div>
    </div>
  );
}
