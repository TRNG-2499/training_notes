/*
    This file contains TypeScript types for the auth feature.

    i.e. Many components need to know who is logged in, so we 
    keep that information in Redux state.
 */
export interface User {
  id: string;
  displayName: string;
}

export interface AuthState {
  // `null` means "no one is logged in". It's serializable and explicit.
  user: User | null;
}