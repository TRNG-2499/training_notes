import { createSlice } from '@reduxjs/toolkit';
import type { UiState } from './uiTypes';

/*
    The UI feature as a slice.
*/
const initialState: UiState = { theme: 'light' };

const uiSlice = createSlice({
    name: 'ui',
    initialState,
    reducers: {
        themeToggled(state) {
            state.theme = state.theme === 'light' ? 'dark' : 'light';
        },
    },
});

export const { themeToggled } = uiSlice.actions;
export const uiReducer = uiSlice.reducer;