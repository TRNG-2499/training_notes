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

export type AppDispatch = typeof store.dispatch;
