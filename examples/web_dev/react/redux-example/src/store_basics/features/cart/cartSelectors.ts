import type { RootState } from '../../app/rootState';
import type { Product } from '../products/productTypes';

export const selectCartItems = (state: RootState) => state.cart.items;

export interface CartLineItem {
    product: Product;
    quantity: number;
    lineTotal: number;
}

export const selectCartLineItems = (state: RootState): CartLineItem[] =>
    state.cart.items.flatMap((item) => {
        const product = state.products.entities[item.productId];

        if (!product) return [];

        return [{ product, quantity: item.quantity, lineTotal: product.price * item.quantity }];
    });

export const selectCartTotal = (state: RootState): number =>
    selectCartLineItems(state).reduce((sum, line) => sum + line.lineTotal, 0);

export const selectCartItemCount = (state: RootState): number =>
    state.cart.items.reduce((sum, item) => sum + item.quantity, 0);