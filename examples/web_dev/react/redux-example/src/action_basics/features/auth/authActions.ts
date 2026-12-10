/*
    This file represents action creators for the "auth"
    feature of the application. 

    With one action, there can be many reactions:
        i.e. when 'auth/LoggedOut' is dispatched
        The auth reducer can set the 'user' to null
        and the cart reducer can clear the cart.
*/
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