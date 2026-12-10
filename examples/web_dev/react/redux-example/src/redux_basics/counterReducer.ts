import type { CounterAction } from './counterActions';

export interface CounterState {
    value: number;
}

const initialState: CounterState = { value: 0 };

// Signature: (currentState, action) => newState
// The default parameter supplies the initial state the first time Redux
// calls the reducer, when no state exists yet (state is `undefined`).
export function counterReducer(
    state: CounterState = initialState,
    action: CounterAction
): CounterState {
    switch (action.type) {
        case 'counter/incremented':
            // Return a NEW object; never modify the existing `state`
            // Note that for this example the use of the Spread Operator
            // to decompose the current state is not required, because i
            // only have a single state variable (value). However, it is
            // common practice to do this anyway, because it makes reshaping
            // your State more maintainable (i.e. I can add a new field to
            // the CounterState interface and won't need to make any changes
            // to this case statement)
            return { ...state, value: state.value + 1 };

        case 'counter/decremented':
            return { ...state, value: state.value - 1 };

        case 'counter/amountAdded':
            // TypeScript knows `action.payload` exists here, because the
            // union was narrowed by `action.type`
            return { ...state, value: state.value + action.payload };

        default:
            // Always return the existing state for actions this reducer
            //    doesn't handle. Redux dispatches its own internal actions,
            //    such as the one that sets up the initial state.
            return state;
    }
}