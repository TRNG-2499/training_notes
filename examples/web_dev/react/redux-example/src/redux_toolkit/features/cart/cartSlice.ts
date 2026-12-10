/* 
    The cart feature as a slice.
*/
import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { CartState } from './cartTypes';
import { loggedOut } from '../auth/authSlice';

const initialState: CartState = { items: [] };

const cartSlice = createSlice({
    name: 'cart',
    initialState,
    reducers: {
        // payload: the productId (a plain string this time, to keep it simple)
        itemAdded(state, action: PayloadAction<string>) {
            const existing = state.items.find((item) => item.productId === action.payload);

            if (existing) {
                existing.quantity += 1;
            } else {
                state.items.push({ productId: action.payload, quantity: 1 });
            }
        },

        itemQuantityDecreased(state, action: PayloadAction<string>) {
            const existing = state.items.find((item) => item.productId === action.payload);
            if (!existing) return; // Not in the cart, so nothing to change

            if (existing.quantity === 1) {
                state.items = state.items.filter((item) => item.productId !== action.payload);
            } else {
                existing.quantity -= 1;
            }
        },

        // Returning a value REPLACES this slice's state entirely
        cartCleared() {
            return initialState;
        },
    },

    // extraReducers: respond to actions this slice did NOT create.
    // Here, the cart listens for the AUTH slice's loggedOut action,
    // the same "one event, many reactions" idea.
    extraReducers: (builder) => {
        builder.addCase(loggedOut, () => initialState);
    },
});

// Generated action creators. Their types come from the slice name + key:
//   itemAdded -> 'cart/itemAdded'
//   itemQuantityDecreased -> 'cart/itemQuantityDecreased'
//   cartCleared -> 'cart/cartCleared'
export const { itemAdded, itemQuantityDecreased, cartCleared } = cartSlice.actions;
export const cartReducer = cartSlice.reducer;