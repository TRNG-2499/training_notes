import type { AuthState } from '../features/auth/authTypes';
import type { UiState } from '../features/ui/uiTypes';
import type { ProductsState } from '../features/products/productTypes';
import type { CartState } from '../features/cart/cartTypes';

/*
    This interface defines the shape of the ENTIRE state tree for
    the application. It is a combination of all the individual 
    feature states.

    Note: This interface is written by hand here, but in a real
    application (and as we'll see later) it can be generated 
    automatically from the store.
*/
export interface RootState {
  auth: AuthState;
  ui: UiState;
  products: ProductsState;
  cart: CartState;
}