export interface User {
    id: string;
    displayName: string;
}

export interface AuthState {
    user: User | null;
}