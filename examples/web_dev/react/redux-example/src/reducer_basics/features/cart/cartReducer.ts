/*
    Manages ONLY the `cart` slice of state.
    Shape: (state, action) => newState

    It accepts AppAction (every action in the app), not just CartAction,
    because it also responds to an AUTH action ('auth/loggedOut').
*/

import type { CartState } from './cartTypes';
import type { AppAction } from '../../app/appAction';

// The starting state. This is only exported for this demo's ease of use
export const initialCartState: CartState = { items: [] };

export function cartReducer(
    state: CartState = initialCartState, // Default parameter = initial state
    action: AppAction
): CartState {                          // Always returns a CartState
    switch (action.type) {
        // NOTE: the curly braces after `case ...:` give each case its own
        // scope, so `const productId` can be declared in more than one case.
        case 'cart/itemAdded': {
            const { productId } = action.payload;
            const existing = state.items.find((item) => item.productId === productId);

            if (existing) {
                // Already in the cart → return a new state with that quantity + 1
                return {
                    ...state,
                    items: state.items.map((item) =>
                        item.productId === productId ? { ...item, quantity: item.quantity + 1 } : item
                    ),
                };
            }

            // Not in the cart yet → return a new state with the item added
            return { ...state, items: [...state.items, { productId, quantity: 1 }] };
        }

        case 'cart/itemQuantityDecreased': {
            const { productId } = action.payload;
            const existing = state.items.find((item) => item.productId === productId);

            // Not in the cart → nothing to change
            if (!existing) return state;

            // Last one → remove the item entirely
            if (existing.quantity === 1) {
                return { ...state, items: state.items.filter((item) => item.productId !== productId) };
            }

            // Otherwise → quantity - 1
            return {
                ...state,
                items: state.items.map((item) =>
                    item.productId === productId ? { ...item, quantity: item.quantity - 1 } : item
                ),
            };
        }

        // Two different actions with the same result. Stacking cases is allowed.
        case 'cart/cleared':
        case 'auth/loggedOut': // Responding to ANOTHER feature's action
            return initialCartState;

        default:
            // Every reducer receives EVERY action. Ignore the ones that
            //    don't concern the cart by returning the state unchanged.
            return state;
    }
}
