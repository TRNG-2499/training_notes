import { Outlet, Link} from "react-router-dom";

/*
    This component is used to demonstrate basic routing. It contains a 
    navigation bar with links to the Home and About pages, and an Outlet 
    component that renders the matched child route's content. The footer
    is also included at the bottom of the page.

    Note: A more modular approach would be to create a separate NavBar
    Component, and include a list of NavLinks, using the map function
    to dynamically generate the links.

    For this example, we are keeping it simple and using a single 
    component to demonstrate routing.
*/
function NavBar() {
    return (
        <div id="nav">
            <nav>
                <Link to="/">Home</Link> | <Link to="/about">About</Link>
            </nav>

            {/* Outlet marks where the matched child route's content appears */}
            <Outlet />

            <footer id="footer">Store | 555.555.5555 </footer>
        </div>
    )
}

export default NavBar;