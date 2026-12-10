import type { CartAction } from '../features/cart/cartActions';
import type { ProductAction } from '../features/products/productActions';
import type { AuthAction } from '../features/auth/authActions';
import type { UiAction } from '../features/ui/uiActions';

// Updated to include UiAction and new Slice
export type AppAction = CartAction | ProductAction | AuthAction | UiAction;

export function describeAction(action: AppAction): string {
    switch (action.type) {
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
        case 'ui/themeToggled':
            return 'Toggled the theme';
        default: {
            const unhandled: never = action;
            return `Unknown action: ${JSON.stringify(unhandled)}`;
        }
    }
}