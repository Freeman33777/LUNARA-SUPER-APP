import React, {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from 'react';

export type Cart = Record<string, number>;

interface CartContextValue {
  cart: Cart;
  addToCart: (dishId: string, amount: number) => void;
  setItemQuantity: (dishId: string, nextQuantity: number) => void;
  clearCart: () => void;
}

const CartContext = createContext<CartContextValue | null>(null);

/**
 * Shared food cart so the Home screen's "Add +" buttons can add items without
 * opening the detail page, and the Food screen shows the same cart afterwards.
 */
export function CartProvider({ children }: { children: ReactNode }) {
  const [cart, setCart] = useState<Cart>({});

  const addToCart = useCallback((dishId: string, amount: number) => {
    setCart((previous) => ({
      ...previous,
      [dishId]: Math.min((previous[dishId] || 0) + amount, 99),
    }));
  }, []);

  const setItemQuantity = useCallback(
    (dishId: string, nextQuantity: number) => {
      setCart((previous) => {
        const next = { ...previous };
        if (nextQuantity <= 0) {
          delete next[dishId];
        } else {
          next[dishId] = Math.min(nextQuantity, 99);
        }
        return next;
      });
    },
    [],
  );

  const clearCart = useCallback(() => setCart({}), []);

  const value = useMemo(
    () => ({ cart, addToCart, setItemQuantity, clearCart }),
    [cart, addToCart, setItemQuantity, clearCart],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used inside a CartProvider');
  }
  return context;
}
