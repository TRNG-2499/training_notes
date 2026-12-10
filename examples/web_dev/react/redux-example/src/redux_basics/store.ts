import { legacy_createStore as createStore } from 'redux';
import { counterReducer } from './counterReducer';

// NOTE: In Redux 5, plain `createStore` is marked as deprecated, which
// shows a strikethrough in your editor. It still works; the Redux team
// wants to steer new projects toward Redux Toolkit's `configureStore`
// `legacy_createStore` is the same function without the warning,
// and it's handy for learning how Redux works underneath.
export const store = createStore(counterReducer);

// Derive the state type from the store itself, so it stays in sync
// automatically as the reducer changes. 
export type RootState = ReturnType<typeof store.getState>;