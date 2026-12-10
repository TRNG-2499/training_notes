/*
    Manages the `products` slice, including the async trio

    Moves the single `status` field through its values.
*/
import type { AppAction } from '../../app/appAction';
import type { ProductsState } from './productTypes';
import { normalizeProducts } from './normalizeProducts';

export const initialProductsState: ProductsState = {
    ids: [],
    entities: {},
    status: 'idle',
    error: null,
};

export function productsReducer(
    state: ProductsState = initialProductsState,
    action: AppAction
): ProductsState {
    switch (action.type) {
        case 'products/fetchStarted':
            return { ...state, status: 'loading', error: null };

        case 'products/fetchSucceeded':
            return {
                ...state,
                // normalizeProducts turns the API array into { ids, entities }
                ...normalizeProducts(action.payload.products),
                status: 'succeeded',
            };

        case 'products/fetchFailed':
            return { ...state, status: 'failed', error: action.payload.error };

        case 'products/priceChanged': {
            const { productId, newPrice } = action.payload;
            const product = state.entities[productId];

            if (!product) return state; // Unknown product, so nothing to change

            // Copy each level down to the product, and change only its price
            return {
                ...state,
                entities: {
                    ...state.entities,
                    [productId]: { ...product, price: newPrice },
                },
            };
        }

        default:
            return state;
    }
}