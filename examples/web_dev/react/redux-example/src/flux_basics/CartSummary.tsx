import { cartStore } from './CartStore';

import { useEffect, useState } from 'react';

// READING: the view subscribes to the store and re-renders on change
export function CartSummary() {
  const [cart, setCart] = useState(cartStore.getState());

  useEffect(() => {
    // Subscribe when the component mounts...
    const unsubscribe = cartStore.subscribe(() => setCart(cartStore.getState()));
    // ...and unsubscribe when it unmounts, to avoid memory leaks
    return unsubscribe;
  }, []);

  // Derived data is calculated during render, not stored
  const total = cart.items.reduce((sum, item) => sum + item.price, 0);

  return (
    <div>
      <p>Items in cart: {cart.items.length}</p>
      <p>Total: ${total.toFixed(2)}</p>
    </div>
  );
}