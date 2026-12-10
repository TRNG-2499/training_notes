/*
    Manages the `auth` slice.
*/
import type { AppAction } from '../../app/appAction';
import type { AuthState } from './authTypes';

export const initialAuthState: AuthState = { user: null };

export function authReducer(state: AuthState = initialAuthState, action: AppAction): AuthState {
    switch (action.type) {
        case 'auth/loggedIn':
            return { ...state, user: action.payload.user };

        case 'auth/loggedOut':
            // cartReducer ALSO handles this action. Each reducer only
            // worries about its own slice of state.
            return { ...state, user: null };

        default:
            return state;
    }
}