import type { AuthState } from '../features/auth/authTypes';
import type { UiState } from '../features/ui/uiTypes';
import type { ProductsState } from '../features/products/productTypes';
import type { CartState } from '../features/cart/cartTypes';

export interface RootState {
    auth: AuthState;
    ui: UiState;
    products: ProductsState;
    cart: CartState;
}