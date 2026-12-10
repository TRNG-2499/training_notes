import type { store } from './store';

// The state structure is determined by the combination of
// slices in your application's createStore Function call
// As such, this allows you to bind the structure of your
// applications status to a type that you can reference elsewhere
export type RootState = ReturnType<typeof store.getState>;
