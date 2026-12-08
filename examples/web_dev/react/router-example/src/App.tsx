import './App.css'
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import NavBar from "./basic-routing/NavBar";
import Home from "./basic-routing/Home";
import About from "./basic-routing/About";
import ProductDetails from './products/ProductDetails';
import Reviews from './products/Reviews';
import NotFound from './basic-routing/NotFound';


function App() {
    return (
        // BrowserRouter is a basic, top-level routing component. All Routing for you application must reside within
        // this component. Note: I have included it here, but you might also include the BrowserRouter in the main.tsx file
        <BrowserRouter>
            {/* The Routes component defines the different routes for our application. All of your expected 
                'Route' Components should be declared within the 'Routes' component*/}
            <Routes>
                {/* Our Nav Bar shows up on every page - so we make this our parent route */}
                <Route path="/" element={<NavBar />}>
                    {/* Home is our landing page - it uses index. Index routes do not have a path attribute */}
                    <Route index element={<Home />} />
                    <Route path="/about" element={<About />} />

                    {/* Reviews are tied to specific products - so we nest that component under the ProductDetails
                        component - the same path param is passed to Reviews so React knows which review to display */}
                    <Route path="/products/:productId" element={<ProductDetails />}>
                        <Route path="reviews" element={<Reviews />} />
                    </Route>
                    
                    <Route path="*" element={<NotFound />} />
                </Route>
            </Routes>
        </BrowserRouter>
    )
}

export default App
