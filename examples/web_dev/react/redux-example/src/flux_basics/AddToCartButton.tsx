import { appDispatcher } from './Dispatcher';
import { itemAdded } from './cartActions';
import type { CartItem } from './cartActions';


// This is a 'view' components (a component that is viewed by the users)
// It is responsible for triggering the entire Flux workflow...
export function AddToCartButton({ item }: { item: CartItem }) {
  return (
    <button onClick={() => appDispatcher.dispatch(itemAdded(item))}>
      Add {item.name}
    </button>
  );
}