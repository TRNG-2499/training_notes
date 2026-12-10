import { appDispatcher, type Dispatcher } from './Dispatcher';
import type { CartAction, CartItem } from './cartActions';

interface CartState {
  items: CartItem[];
  // Note: there is no `total` field. A total can always be calculated
  // from `items`, so storing it would duplicate data that could drift
  // out of sync. (More on this in Topic 3: Organizing State.)
}

class CartStore {
  private state: CartState = { items: [] };
  private listeners: Array<() => void> = [];

  constructor(dispatcher: Dispatcher<CartAction>) {
    // The store registers with the dispatcher; it is never called directly
    dispatcher.register((action) => this.handleAction(action));
  }

  // Views can READ state through a getter...
  getState(): CartState {
    return this.state;
  }

  // ...and subscribe to be told when it changes.
  // Returns an "unsubscribe" function for cleanup.
  subscribe(listener: () => void): () => void {
    // This listener list is the list of functions that
    // would be called when an action takes place (i.e. the
    // dispatcher informs the store of the action...)
    this.listeners.push(listener);


    // this is the unsubscribe function - it works by filtering out the
    // listener currently being referenced, and leaves all others
    return () => {
      this.listeners = this.listeners.filter((l) => l !== listener);
    };
  }

  private handleAction(action: CartAction): void {
    switch (action.type) {
      case 'cart/itemAdded':
        // Best practice: build a NEW state object instead of mutating.
        // A new object reference tells React the data really changed.
        this.state = { items: [...this.state.items, action.payload] };
        break;

      case 'cart/itemRemoved':
        this.state = {
          items: this.state.items.filter((item) => item.id !== action.payload.id),
        };
        break;

      default:
        return; // Not an action this store cares about, so don't notify anyone
    }

    this.emitChange();
  }

  // This emitChange() will inform our views that are subscribed to update their view
  // i.e. pull the state of the CartStore again, because the state has changed in some way
  private emitChange(): void {
    this.listeners.forEach((listener) => listener());
  }
}

export const cartStore = new CartStore(appDispatcher);