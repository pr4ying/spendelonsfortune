import { useState, useMemo } from 'react';
import { ITEMS, ELON_TOTAL_WEALTH } from '../data';
import { CartItem } from '../types';

export function useCart() {
  const [cart, setCart] = useState<Record<string, number>>({});
  const [shownTriviaIds, setShownTriviaIds] = useState<Set<string>>(new Set());
  const [activeTrivia, setActiveTrivia] = useState<string | null>(null);

  const totalSpent = useMemo(() => {
    return Object.entries(cart).reduce((sum, [id, qty]) => {
      const item = ITEMS.find(i => i.id === id);
      return sum + (item ? item.cost * (qty as number) : 0);
    }, 0);
  }, [cart]);

  const remaining = ELON_TOTAL_WEALTH - totalSpent;

  const handleAdd = (id: string, cost: number) => {
    if (remaining >= cost) {
      setCart(prev => ({ ...prev, [id]: (prev[id] || 0) + 1 }));
      
      const item = ITEMS.find(i => i.id === id);
      if (item?.category === 'mega' && item.trivia && !shownTriviaIds.has(item.id)) {
        setActiveTrivia(item.trivia);
        setShownTriviaIds(prev => {
          const next = new Set(prev);
          next.add(item.id);
          return next;
        });
      }
    }
  };

  const handleRemove = (id: string) => {
    setCart(prev => {
      const current = prev[id] || 0;
      if (current <= 1) {
        const newCart = { ...prev };
        delete newCart[id];
        return newCart;
      }
      return { ...prev, [id]: current - 1 };
    });
  };

  const handleReset = () => {
    setCart({});
  };

  const closeTrivia = () => {
    setActiveTrivia(null);
  };

  const cartItems: CartItem[] = useMemo(() => {
    return Object.entries(cart)
      .filter(([_, quantity]) => (quantity as number) > 0)
      .map(([id, quantity]) => {
        const item = ITEMS.find(i => i.id === id)!;
        return { ...item, quantity: quantity as number };
      })
      .sort((a, b) => b.cost - a.cost);
  }, [cart]);

  return {
    cart,
    cartItems,
    totalSpent,
    remaining,
    handleAdd,
    handleRemove,
    handleReset,
    activeTrivia,
    closeTrivia,
  };
}
