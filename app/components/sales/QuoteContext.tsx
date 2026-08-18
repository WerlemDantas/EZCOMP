"use client";

import { createContext, useContext, useMemo, useState } from "react";
import type { ReactNode } from "react";

type QuoteContextValue = {
  quantities: Record<string, number>;
  itemCount: number;
  addProduct: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  clearQuote: () => void;
};

const QuoteContext = createContext<QuoteContextValue | null>(null);

export function QuoteProvider({ children }: { children: ReactNode }) {
  const [quantities, setQuantities] = useState<Record<string, number>>({});

  const value = useMemo<QuoteContextValue>(() => {
    const itemCount = Object.values(quantities).reduce(
      (total, quantity) => total + quantity,
      0,
    );

    return {
      quantities,
      itemCount,
      addProduct(productId) {
        setQuantities((current) => ({
          ...current,
          [productId]: (current[productId] ?? 0) + 1,
        }));
      },
      updateQuantity(productId, quantity) {
        setQuantities((current) => {
          const next = { ...current };

          if (quantity <= 0) {
            delete next[productId];
          } else {
            next[productId] = quantity;
          }

          return next;
        });
      },
      clearQuote() {
        setQuantities({});
      },
    };
  }, [quantities]);

  return <QuoteContext.Provider value={value}>{children}</QuoteContext.Provider>;
}

export function useQuote() {
  const context = useContext(QuoteContext);

  if (!context) {
    throw new Error("useQuote deve ser usado dentro de QuoteProvider");
  }

  return context;
}
