/* store.ts
    UPDATED: configureStore replaces createStore + combineReducers.
    (rootReducer.ts is no longer needed.)

    configureStore also, automatically:
        - combines the slice reducers (the keys become the state's top-level keys)
        - connects the Redux DevTools browser extension
        - enables async thunks like fetchProducts
        - adds development-only checks that warn about accidental mutations 
            and non-serializable values
*/
import { configureStore } from '@reduxjs/toolkit';
import { authReducer } from '../features/auth/authSlice';
import { uiReducer } from '../features/ui/uiSlice';
import { productsReducer } from '../features/products/productSlice';
import { cartReducer } from '../features/cart/cartSlice';

export const store = configureStore({
    reducer: {
        auth: authReducer,
        ui: uiReducer,
        products: productsReducer,
        cart: cartReducer,
    },
});

// AppDispatch now also understands 'thunks', so store.dispatch(fetchProducts(false))
// is fully typed. 
export type AppDispatch = typeof store.dispatch;
