import React, { createContext, useContext, useEffect, useMemo, useRef, useState } from 'react';
import { PRODUCTS, type Product } from '../data/products';

export interface CartItem {
  productId: string;
  size: string;
  color: string;
  quantity: number;
}

export interface CustomerInfo {
  fullName: string;
  email: string;
  phone: string;
}

export interface ShippingAddress {
  street: string;
  city: string;
  state: string;
  pinCode: string;
  country: string;
}

export interface OrderItemSnapshot {
  productId: string;
  name: string;
  category: string;
  image: string;
  imagePosition?: string;
  imageAlt: string;
  size: string;
  color: string;
  unitPrice: number;
  quantity: number;
  lineTotal: number;
}

export interface OrderRecord {
  orderId: string;
  createdAt: string;
  customer: CustomerInfo;
  shippingAddress: ShippingAddress;
  paymentMethod: 'Cash on Delivery';
  items: OrderItemSnapshot[];
  subtotal: number;
  shippingFee: number;
  total: number;
}

export const FREE_SHIPPING_THRESHOLD = 500;
export const STANDARD_SHIPPING_FEE = 25;

interface StoreContextValue {
  cart: CartItem[];
  wishlist: string[];
  orders: OrderRecord[];
  isCartOpen: boolean;
  isSearchOpen: boolean;
  openCart: () => void;
  closeCart: () => void;
  openSearch: () => void;
  closeSearch: () => void;
  addToCart: (
    productId: string,
    size?: string,
    quantity?: number,
    color?: string,
    openDrawer?: boolean
  ) => void;
  updateCartQuantity: (
    productId: string,
    size: string,
    color: string,
    delta: number
  ) => void;
  removeFromCart: (productId: string, size: string, color: string) => void;
  clearCart: () => void;
  toggleWishlist: (productId: string) => void;
  moveWishlistToCart: (productId: string) => void;
  isWishlisted: (productId: string) => boolean;
  placeOrder: (
    customer: CustomerInfo,
    shippingAddress: ShippingAddress,
    paymentMethod: 'Cash on Delivery'
  ) => OrderRecord | null;
  getOrderById: (orderId: string) => OrderRecord | undefined;
  cartCount: number;
  wishlistCount: number;
  cartSubtotal: number;
  shippingFee: number;
  cartTotal: number;
  getCartDetails: () => Array<CartItem & { product: Product }>;
}

const CART_STORAGE_KEY = 'vogue_store_cart_v1';
const WISHLIST_STORAGE_KEY = 'vogue_store_wishlist_v1';
const ORDERS_STORAGE_KEY = 'vogue_store_orders_v1';

const StoreContext = createContext<StoreContextValue | undefined>(undefined);

function readCartStorage(): CartItem[] {
  try {
    const raw = window.localStorage.getItem(CART_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as Array<Partial<CartItem>>;
    return parsed
      .filter((entry): entry is Partial<CartItem> & { productId: string } =>
        Boolean(entry && entry.productId)
      )
      .map((entry) => {
        const product = PRODUCTS.find((p) => p.id === entry.productId);
        return {
          productId: entry.productId,
          size: entry.size ?? product?.sizes[0] ?? 'One Size',
          color: entry.color ?? product?.color ?? 'Default',
          quantity:
            typeof entry.quantity === 'number' && entry.quantity >= 1
              ? entry.quantity
              : 1,
        };
      });
  } catch {
    return [];
  }
}

function readWishlistStorage(): string[] {
  try {
    const raw = window.localStorage.getItem(WISHLIST_STORAGE_KEY);
    if (!raw) return [];
    return JSON.parse(raw) as string[];
  } catch {
    return [];
  }
}

function readOrdersStorage(): OrderRecord[] {
  try {
    const raw = window.localStorage.getItem(ORDERS_STORAGE_KEY);
    if (!raw) return [];
    return JSON.parse(raw) as OrderRecord[];
  } catch {
    return [];
  }
}

function generateUniqueOrderId(): string {
  const year = new Date().getFullYear();
  const timestampPart = Date.now().toString(36).toUpperCase().slice(-4);
  const randomPart = Math.random().toString(36).toUpperCase().slice(2, 6);
  return `VOG-${year}-${timestampPart}${randomPart}`;
}

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>(() => readCartStorage());
  const [wishlist, setWishlist] = useState<string[]>(() => readWishlistStorage());
  const [orders, setOrders] = useState<OrderRecord[]>(() => readOrdersStorage());
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const isPlacingOrderRef = useRef(false);

  useEffect(() => {
    try {
      window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch {
      // Ignore storage quota errors cleanly
    }
  }, [cart]);

  useEffect(() => {
    try {
      window.localStorage.setItem(WISHLIST_STORAGE_KEY, JSON.stringify(wishlist));
    } catch {
      // Ignore storage quota errors cleanly
    }
  }, [wishlist]);

  useEffect(() => {
    try {
      window.localStorage.setItem(ORDERS_STORAGE_KEY, JSON.stringify(orders));
    } catch {
      // Ignore storage quota errors cleanly
    }
  }, [orders]);

  const addToCart = (
    productId: string,
    size?: string,
    quantity = 1,
    color?: string,
    openDrawer = true
  ) => {
    const product = PRODUCTS.find((item) => item.id === productId);
    if (!product) return;

    const chosenSize = size || product.sizes[0] || 'One Size';
    const chosenColor = color || product.color;
    const safeQty = Math.max(1, quantity);

    setCart((prev) => {
      const existingIndex = prev.findIndex(
        (item) =>
          item.productId === productId &&
          item.size === chosenSize &&
          item.color === chosenColor
      );
      if (existingIndex > -1) {
        return prev.map((item, idx) =>
          idx === existingIndex
            ? { ...item, quantity: item.quantity + safeQty }
            : item
        );
      }
      return [
        ...prev,
        {
          productId,
          size: chosenSize,
          color: chosenColor,
          quantity: safeQty,
        },
      ];
    });

    if (openDrawer) {
      setIsCartOpen(true);
    }
  };

  const updateCartQuantity = (
    productId: string,
    size: string,
    color: string,
    delta: number
  ) => {
    setCart((prev) =>
      prev.map((item) =>
        item.productId === productId &&
        item.size === size &&
        item.color === color
          ? { ...item, quantity: Math.max(1, item.quantity + delta) }
          : item
      )
    );
  };

  const removeFromCart = (productId: string, size: string, color: string) => {
    setCart((prev) =>
      prev.filter(
        (item) =>
          !(
            item.productId === productId &&
            item.size === size &&
            item.color === color
          )
      )
    );
  };

  const clearCart = () => {
    setCart([]);
  };

  const toggleWishlist = (productId: string) => {
    setWishlist((prev) =>
      prev.includes(productId)
        ? prev.filter((id) => id !== productId)
        : [...prev, productId]
    );
  };

  const moveWishlistToCart = (productId: string) => {
    const product = PRODUCTS.find((item) => item.id === productId);
    if (!product) return;
    addToCart(product.id, product.sizes[0], 1, product.color, false);
    setWishlist((prev) => prev.filter((id) => id !== productId));
  };

  const isWishlisted = (productId: string) => wishlist.includes(productId);

  const cartCount = useMemo(
    () => cart.reduce((sum, item) => sum + item.quantity, 0),
    [cart]
  );

  const wishlistCount = wishlist.length;

  const getCartDetails = () =>
    cart
      .map((item) => {
        const product = PRODUCTS.find((p) => p.id === item.productId);
        return product ? { ...item, product } : null;
      })
      .filter((entry): entry is CartItem & { product: Product } => entry !== null);

  const cartSubtotal = useMemo(
    () =>
      getCartDetails().reduce(
        (sum, entry) => sum + entry.product.price * entry.quantity,
        0
      ),
    [cart]
  );

  const shippingFee = useMemo(() => {
    if (cartSubtotal === 0) return 0;
    return cartSubtotal >= FREE_SHIPPING_THRESHOLD ? 0 : STANDARD_SHIPPING_FEE;
  }, [cartSubtotal]);

  const cartTotal = cartSubtotal + shippingFee;

  const placeOrder = (
    customer: CustomerInfo,
    shippingAddress: ShippingAddress,
    paymentMethod: 'Cash on Delivery'
  ): OrderRecord | null => {
    if (isPlacingOrderRef.current) return null;
    const currentDetails = getCartDetails();
    if (currentDetails.length === 0) return null;

    isPlacingOrderRef.current = true;
    try {
      const subtotal = currentDetails.reduce(
        (sum, entry) => sum + entry.product.price * entry.quantity,
        0
      );
      const shipping =
        subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : STANDARD_SHIPPING_FEE;

      const orderItems: OrderItemSnapshot[] = currentDetails.map((entry) => ({
        productId: entry.product.id,
        name: entry.product.name,
        category: entry.product.category,
        image: entry.product.colorImages?.[entry.color] ?? entry.product.image,
        imagePosition: entry.product.imagePosition,
        imageAlt: entry.product.imageAlt,
        size: entry.size,
        color: entry.color,
        unitPrice: entry.product.price,
        quantity: entry.quantity,
        lineTotal: entry.product.price * entry.quantity,
      }));

      const newOrder: OrderRecord = {
        orderId: generateUniqueOrderId(),
        createdAt: new Date().toISOString(),
        customer,
        shippingAddress,
        paymentMethod,
        items: orderItems,
        subtotal,
        shippingFee: shipping,
        total: subtotal + shipping,
      };

      const nextOrders = [newOrder, ...orders];
      setOrders(nextOrders);
      setCart([]);

      try {
        window.localStorage.setItem(
          ORDERS_STORAGE_KEY,
          JSON.stringify(nextOrders)
        );
        window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify([]));
      } catch {
        // Ignore storage quota errors cleanly
      }

      return newOrder;
    } finally {
      window.setTimeout(() => {
        isPlacingOrderRef.current = false;
      }, 400);
    }
  };

  const getOrderById = (orderId: string): OrderRecord | undefined => {
    return orders.find((order) => order.orderId === orderId);
  };

  return (
    <StoreContext.Provider
      value={{
        cart,
        wishlist,
        orders,
        isCartOpen,
        isSearchOpen,
        openCart: () => setIsCartOpen(true),
        closeCart: () => setIsCartOpen(false),
        openSearch: () => setIsSearchOpen(true),
        closeSearch: () => setIsSearchOpen(false),
        addToCart,
        updateCartQuantity,
        removeFromCart,
        clearCart,
        toggleWishlist,
        moveWishlistToCart,
        isWishlisted,
        placeOrder,
        getOrderById,
        cartCount,
        wishlistCount,
        cartSubtotal,
        shippingFee,
        cartTotal,
        getCartDetails,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) {
    throw new Error('useStore must be used inside StoreProvider');
  }
  return ctx;
}
