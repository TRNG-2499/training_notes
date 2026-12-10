import type { CartState } from './cartTypes';
import type { AppAction } from '../../app/appAction';

export const initialCartState: CartState = { items: [] };

export function cartReducer(
    state: CartState = initialCartState,
    action: AppAction
): CartState {
    switch (action.type) {
        case 'cart/itemAdded': {
            const { productId } = action.payload;
            const existing = state.items.find((item) => item.productId === productId);

            if (existing) {
                return {
                    ...state,
                    items: state.items.map((item) =>
                        item.productId === productId ? { ...item, quantity: item.quantity + 1 } : item
                    ),
                };
            }

            return { ...state, items: [...state.items, { productId, quantity: 1 }] };
        }

        case 'cart/itemQuantityDecreased': {
            const { productId } = action.payload;
            const existing = state.items.find((item) => item.productId === productId);

            if (!existing) return state;

            if (existing.quantity === 1) {
                return { ...state, items: state.items.filter((item) => item.productId !== productId) };
            }

            return {
                ...state,
                items: state.items.map((item) =>
                    item.productId === productId ? { ...item, quantity: item.quantity - 1 } : item
                ),
            };
        }

        case 'cart/cleared':
        case 'auth/loggedOut':
            return initialCartState;

        default:
            return state;
    }
}
