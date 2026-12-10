/*
    Joins the four feature reducers into ONE root reducer.
    The object keys here become the top-level keys of the state tree.
*/
import { combineReducers } from 'redux';
import { authReducer } from '../features/auth/authReducer';
import { uiReducer } from '../features/ui/uiReducer';
import { productsReducer } from '../features/products/productsReducer';
import { cartReducer } from '../features/cart/cartReducer';

export const rootReducer = combineReducers({
    auth: authReducer,              // state.auth     is managed by authReducer
    ui: uiReducer,                  // state.ui       is managed by uiReducer
    products: productsReducer,      // state.products is managed by productsReducer
    cart: cartReducer,              // state.cart     is managed by cartReducer
});

/*  What combineReducers builds you (simplified):

    function rootReducer(state = {}, action) {
        return {
            auth:     authReducer(state.auth, action),
            ui:       uiReducer(state.ui, action),
            products: productsReducer(state.products, action),
            cart:     cartReducer(state.cart, action),
        };
    }

    Every feature reducer receives EVERY action, but only its OWN slice of state.
*/