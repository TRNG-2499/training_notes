/*
    Creates the singleton store for the whole app.
*/
import { legacy_createStore as createStore } from 'redux';
import { rootReducer } from './rootReducer';

// When this line runs, the store dispatches an internal setup action.
// Every reducer falls through to its `default` case with `state` undefined,
// so each one returns its INITIAL state.
export const store = createStore(rootReducer);

// Derived types: they always match the real store, so they never drift.
// AppDispatch is used with React-Redux's typed hooks in Topic 8.
export type AppDispatch = typeof store.dispatch;

// REMINDER: `legacy_createStore` is the same function as `createStore`
// without the deprecation strikethrough. Redux Toolkit's `configureStore`
// will replace this, but its worth showcasing this 'vanilla' approach.
