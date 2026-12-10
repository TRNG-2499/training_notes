// A discriminated union of every action the counter understands.
// The `type` field is a string literal, so TypeScript can tell the actions apart.
export type CounterAction =
    | { type: 'counter/incremented' }
    | { type: 'counter/decremented' }
    | { type: 'counter/amountAdded'; payload: number };

// Action creators: helper functions that build action objects.
// Best practice: use these instead of typing out objects by hand,
//    so a typo like 'counter/incrimented' can't slip through.
export const incremented = (): CounterAction => ({ type: 'counter/incremented' });

export const decremented = (): CounterAction => ({ type: 'counter/decremented' });

export const amountAdded = (amount: number): CounterAction => ({
    type: 'counter/amountAdded',
    payload: amount,
});