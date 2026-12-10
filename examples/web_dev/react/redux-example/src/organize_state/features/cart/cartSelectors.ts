import type { RootState } from '../../app/rootState';
import type { Product } from '../products/productTypes';

/*
    Selectors are functions that read or calculate values
    from Redux state. 

    Signature: (state: RootState) => someValue

    Derived data (e.g. totals, counts, combined views) are
    calculated here, not stored in state.
*/

// Simple selector: read a value directly
export const selectCartItems = (state: RootState) => state.cart.items;

// The "joined" shape the UI wants to display: the product details
// combined with the quantity from the cart
export interface CartLineItem {
  product: Product;
  quantity: number;
  lineTotal: number;
}

// Derived selector: combine the cart's IDs with the normalized catalog
export const selectCartLineItems = (state: RootState): CartLineItem[] =>
    // Note: flatMap() is a convenient way to filter out missing products
  state.cart.items.flatMap((item) => {
    const product = state.products.entities[item.productId];

    // Defensive check: the product might have been removed from the
    // catalog. Skip it rather than crashing.
    if (!product) return [];

    return [{ product, quantity: item.quantity, lineTotal: product.price * item.quantity }];
  });

// Derived selector built from another selector
export const selectCartTotal = (state: RootState): number =>
  selectCartLineItems(state).reduce((sum, line) => sum + line.lineTotal, 0);

export const selectCartItemCount = (state: RootState): number =>
  state.cart.items.reduce((sum, item) => sum + item.quantity, 0);