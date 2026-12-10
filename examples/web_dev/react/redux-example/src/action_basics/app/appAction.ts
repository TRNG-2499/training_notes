/*
    This file represents the union of all actions in the 
    app, plus a helper that turns any action into a 
    readable sentence. The helper shows off TypeScript's 
    narrowing and exhaustiveness checking.
*/
import type { CartAction } from '../features/cart/cartActions';
import type { ProductAction } from '../features/products/productActions';
import type { AuthAction } from '../features/auth/authActions';

export type AppAction = CartAction | ProductAction | AuthAction;

// Utility function to turn any action into a readable sentence.
export function describeAction(action: AppAction): string {
    switch (action.type) {
        // Inside each case, TypeScript has NARROWED `action` to one specific
        // interface, so autocomplete shows exactly the right payload fields.
        case 'cart/itemAdded':
            return `Added product ${action.payload.productId} to the cart`;

        case 'cart/itemQuantityDecreased':
            return `Decreased quantity of product ${action.payload.productId}`;

        case 'cart/cleared':
            return 'Cleared the cart';

        case 'products/priceChanged':
            return `Changed price of ${action.payload.productId} to $${action.payload.newPrice.toFixed(2)}`;

        case 'products/fetchStarted':
            return 'Started loading products';

        case 'products/fetchSucceeded':
            return `Loaded ${action.payload.products.length} products`;

        case 'products/fetchFailed':
            return `Failed to load products: ${action.payload.error}`;

        case 'auth/loggedIn':
            return `${action.payload.user.displayName} logged in`;

        case 'auth/loggedOut':
            return 'User logged out';

        default: {
            // Here is an EXHAUSTIVENESS CHECK, a good practice to ensure
            // that all actions are handled.
            // If every action is handled above, `action` has been narrowed to
            // `never` (no possibilities left), so this assignment compiles.
            // If someone adds a new action to AppAction and forgets a case
            // here, `action` is no longer `never` and the code won't compile.
            // which will give you immediate feedback that you need to handle
            // the new action here.
            const unhandled: never = action;
            return `Unknown action: ${JSON.stringify(unhandled)}`;
        }
    }
}