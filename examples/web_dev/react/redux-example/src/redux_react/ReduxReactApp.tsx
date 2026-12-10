import { useAppSelector } from './app/hooks';
import { Header } from './components/Header';
import { ProductCatalog } from './components/ProductCatalog';
import { Cart } from './components/Cart';

/*
    This example showcases our "connected" (through the 'React-redux' library) 
    React-Redux application. Notice that our App just contains the layout, no props are
    passed to any child. Each component reads what it needs from the
    store. 
*/
export default function ReduxReactApp() {
    const theme = useAppSelector((state) => state.ui.theme);
    const isDark = theme === 'dark';

    return (
        <div
            style={{
                fontFamily: 'sans-serif',
                padding: 16,
                minHeight: '100vh',
                background: isDark ? '#222' : '#fff',
                color: isDark ? '#eee' : '#111',
            }}
        >
            <Header />
            <div style={{ display: 'flex', gap: 24, alignItems: 'flex-start' }}>
                <ProductCatalog />
                <Cart />
            </div>
        </div>
    );
}