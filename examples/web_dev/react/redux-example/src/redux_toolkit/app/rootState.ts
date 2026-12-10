import type { store } from './store';

// No changes are needed to this file for redux-toolkit. 
// It still works the same as before, and is used in 
// typed hooks (more on this soon).
export type RootState = ReturnType<typeof store.getState>;