import { useEffect, useState } from 'react';
import { store, type RootState } from './store';
import {
    incremented,
    decremented,
    amountAdded,
    type CounterAction
} from './counterActions';

export function Counter() {
    // READ: start with the store's current state
    const [reduxState, setReduxState] = useState<RootState>(store.getState());

    // These two are LOCAL component state, not Redux state.
    // No other part of the app cares about the input box or this demo log,
    // so they don't belong in the global store (see Slide 4).
    const [amount, setAmount] = useState(5);
    const [actionLog, setActionLog] = useState<CounterAction[]>([]);

    useEffect(() => {
        // SUBSCRIBE: whenever any action is dispatched, copy the latest
        // store state into this component, which triggers a re-render
        const unsubscribe = store.subscribe(() => {
            setReduxState(store.getState());
        });

        // Best practice: unsubscribe when the component unmounts,
        //    or the store keeps calling a component that no longer exists
        return unsubscribe;
    }, []);

    // WRITE: the ONLY way to change Redux state is to dispatch an action.
    // This helper also records each action so we can display the history.
    const send = (action: CounterAction) => {
        store.dispatch(action);
        setActionLog((log) => [...log, action]);
    };

    return (
        <div>
            <h2>Count: {reduxState.value}</h2>

            <button onClick={() => send(decremented())}>−1</button>
            <button onClick={() => send(incremented())}>+1</button>

            <div>
                <input
                    type="number"
                    value={amount}
                    onChange={(e) => setAmount(Number(e.target.value))}
                />
                <button onClick={() => send(amountAdded(amount))}>Add amount</button>
            </div>

            {/* The action history. Replaying these exact actions from
          { value: 0 } always produces the same count. That's the
          "predictable" in "predictable state container," and it's the
          idea behind Redux DevTools' time-travel debugging. */}
            <h3>Dispatched actions</h3>
            <ol>
                {actionLog.map((action, index) => (
                    <li key={index}>
                        {action.type}
                        {'payload' in action ? ` (payload: ${action.payload})` : ''}
                    </li>
                ))}
            </ol>
        </div>
    );
}
