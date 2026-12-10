import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { AuthState, User } from './authTypes';

/*
    Auth Feature as a Slice. Incldudes the initial state, case reducers,
    and auto-generated actions.
*/
const initialState: AuthState = { user: null };

const authSlice = createSlice({
    name: 'auth', // Prefix for every generated action type: 'auth/...'
    initialState,
    reducers: {
        // Each key becomes an action creator AND an action type.
        // loggedIn → action type 'auth/loggedIn'
        loggedIn(state, action: PayloadAction<User>) {
            state.user = action.payload; // Update state directly; RTK builds the new state
        },

        // No payload needed, so no `action` parameter
        loggedOut(state) {
            state.user = null;
        },
    },
});

// The generated action creators:
//   loggedIn({ id: 'u1', displayName: 'Joseph' })
//     → { type: 'auth/loggedIn', payload: { id: 'u1', displayName: 'Joseph' } }
//   loggedOut()
//     → { type: 'auth/loggedOut' }
export const { loggedIn, loggedOut } = authSlice.actions;

// The generated reducer, which goes into configureStore
export const authReducer = authSlice.reducer;