import { ActionsDemo } from './action_basics/components/ActionsDemo'
import { AddToCartButton } from './flux_basics/AddToCartButton'
import { CartSummary } from './flux_basics/CartSummary'
import { CartDemo } from './organize_state/components/CartDemo'
import { ReducersDemo } from './reducer_basics/components/ReducersDemo'
import { Counter } from './redux_basics/Counter'
import { StoreDemo } from './store_basics/components/StoreDemo'
import { Provider } from 'react-redux'
import { store } from './redux_react/app/store'
import ReduxReactApp from './redux_react/ReduxReactApp'
import { ToolkitDemo } from './redux_toolkit/components/ToolkitDemo'

function App() {

    return (
        <>
            {/* <h1>Flux Basics</h1>
            <AddToCartButton item={{ id: 1, name: 'Apple', price: 0.99 }} />
            <CartSummary />

            <h1>Redux Basics</h1>
            <Counter />

            <h1>Organizing State</h1>
            <CartDemo />

            <h1>Actions Basics</h1>
            <ActionsDemo />

            <h1>Reducers Basics</h1>
            <ReducersDemo />

            <h1>Store Basics</h1>
            <StoreDemo /> */}

            {/* <ToolkitDemo /> */}

            {/* 
                NOTE: The following showcases the integration of React and Redux
                    In your actual application the <Provider> component should wrap
                    your entire application, not just a single component. i.e. place
                    <Provider> as the top-level component of App.tsx or wrap is around
                    your <App> component in main.tsx.
            */}
            <h1>React-Redux</h1>
            <Provider store={store}>
                <ReduxReactApp />
            </Provider>
        </>
    )
}

export default App
