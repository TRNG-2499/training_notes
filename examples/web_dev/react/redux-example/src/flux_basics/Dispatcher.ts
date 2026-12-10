import type { CartAction } from './cartActions';

type ActionCallback<A> = (action: A) => void;

// This is the entity which will update the state of our store. It will do so by calling
// specific functions that are registered under different actions (i.e. when we see the
// 'cart/itemAdded' action, how do we respond?)
export class Dispatcher<A> {
  private callbacks: ActionCallback<A>[] = [];
  private isDispatching = false;

  // Stores register a callback to receive every action
  register(callback: ActionCallback<A>): void {
    this.callbacks.push(callback);
  }

  dispatch(action: A): void {
    // Flux rule: no dispatching in the middle of another dispatch.
    // This prevents runaway chains of updates.
    if (this.isDispatching) {
      throw new Error('Cannot dispatch in the middle of a dispatch.');
    }

    this.isDispatching = true;
    try {
      // Every registered store receives every action
      this.callbacks.forEach((callback) => callback(action));
    } finally {
      this.isDispatching = false; // always reset, even if a store throws
    }
  }
}

export const appDispatcher = new Dispatcher<CartAction>();