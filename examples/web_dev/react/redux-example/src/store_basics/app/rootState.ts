import type { store } from './store';

/*
    The previous version of this file created the RootState by hand
    Now that a real store exists, we can derive the RootState from
    it instead. 
    
    If a reducer's state type ever changes, RootState will update 
    automatically to match those changes.

    The selected, sampleState, and components that import RootState
    from this file don't need to change!
*/
export type RootState = ReturnType<typeof store.getState>;