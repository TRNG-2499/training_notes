import type { User } from './authTypes';

export interface LoggedInAction {
    type: 'auth/loggedIn';
    payload: { user: User };
}

export interface LoggedOutAction {
    type: 'auth/loggedOut';
}

export type AuthAction = LoggedInAction | LoggedOutAction;

export const loggedIn = (user: User): LoggedInAction => ({
    type: 'auth/loggedIn',
    payload: { user },
});

export const loggedOut = (): LoggedOutAction => ({
    type: 'auth/loggedOut',
});