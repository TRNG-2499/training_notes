// productsSlice.ts
// ============================================================
// The products feature as a slice, plus createAsyncThunk for loading.
// ============================================================
import { createSlice, createAsyncThunk, type PayloadAction } from '@reduxjs/toolkit';
import type { ProductsState } from './productTypes';
import { normalizeProducts } from './normalizeProducts';
import { fetchProductsFromApi } from './productsApi';

const initialState: ProductsState = {
    ids: [],
    entities: {},
    status: 'idle',
    error: null,
};

// ------------------------------------------------------------
// createAsyncThunk(typePrefix, asyncFunction)
// Generates THREE action types from the prefix automatically:
//   'products/fetchProducts/pending'   → dispatched when the call starts
//   'products/fetchProducts/fulfilled' → dispatched with the result on success
//   'products/fetchProducts/rejected'  → dispatched with error details on failure
//
// It's the async trio from Topic 4, generated for you, and the API call
// now lives HERE instead of in a component's event handler.
// ------------------------------------------------------------
export const fetchProducts = createAsyncThunk(
    'products/fetchProducts',
    async (shouldFail: boolean) => {
        // Whatever this returns becomes the `fulfilled` action's payload.
        // If it throws, the `rejected` action is dispatched instead.
        return fetchProductsFromApi(shouldFail);
    }
);

const productsSlice = createSlice({
    name: 'products',
    initialState,
    reducers: {
        priceChanged(state, action: PayloadAction<{ productId: string; newPrice: number }>) {
            const product = state.entities[action.payload.productId];
            if (product) product.price = action.payload.newPrice;
        },
    },

    // The thunk's actions are created OUTSIDE this slice, so they're
    // handled in extraReducers.
    extraReducers: (builder) => {
        builder
            .addCase(fetchProducts.pending, (state) => {
                state.status = 'loading';
                state.error = null;
            })
            .addCase(fetchProducts.fulfilled, (state, action) => {
                // action.payload is typed as Product[], inferred from the thunk
                const { ids, entities } = normalizeProducts(action.payload);
                state.ids = ids;
                state.entities = entities;
                state.status = 'succeeded';
            })
            .addCase(fetchProducts.rejected, (state, action) => {
                state.status = 'failed';
                // RTK copies the thrown error's message into action.error.message
                state.error = action.error.message ?? 'Something went wrong';
            });
    },
});

export const { priceChanged } = productsSlice.actions;
export const productsReducer = productsSlice.reducer;