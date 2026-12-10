/*
    Reads the user, the theme, and the cart count, all without any props.

    The cart badge shows the key benefit: a component far away from the
    cart can still read cart data directly. No prop drilling.
*/
import { useAppDispatch, useAppSelector } from '../app/hooks';
import { loggedIn, loggedOut } from '../features/auth/authSlice';
import { themeToggled } from '../features/ui/uiSlice';
import { selectCartItemCount } from '../features/cart/cartSelectors';

export function Header() {
    // Select ONLY what this component needs. Each hook re-renders
    // this component only when ITS selected value changes.
    const user = useAppSelector((state) => state.auth.user);
    const theme = useAppSelector((state) => state.ui.theme);
    const itemCount = useAppSelector(selectCartItemCount);

    const dispatch = useAppDispatch();

    // NOTE: the 'WRONG WAY' would look like this:
    //      const state = useAppSelector((state) => state);
    // i.e. selecting the WHOLE state re-renders the header on every action in the app.
    return (
        <header style={{ display: 'flex', gap: 12, alignItems: 'center', marginBottom: 16 }}>
            <span>Cart Items: {itemCount}</span>

            {user ? (
                <>
                    <span>Signed in as <strong>{user.displayName}</strong></span>
                    <button onClick={() => dispatch(loggedOut())}>Log Out</button>
                </>
            ) : (
                <button onClick={() => dispatch(loggedIn({ id: 'u1', displayName: 'Joseph' }))}>
                    Log In
                </button>
            )}

            <button onClick={() => dispatch(themeToggled())}>
                {theme === 'dark' ? 'Light' : 'Dark'} theme
            </button>
        </header>
    );
}