import SampleApp from './intro/SampleApp';
import LayoutDemo from './layout/LayoutDemo';
import { Routes, Route, BrowserRouter, Outlet } from 'react-router-dom';
import AppNav from './AppNav';
import MUIComponentsDemo from './other-components/MUIComponentsDemo';
import AppShellDemo from './example-app/AppShell';

import { Container } from '@mui/material';

function App() {
    return (
        <>
            <BrowserRouter>
                    <Routes>
                        <Route element={<MuiIntroDemo />} >
                            <Route path="/" element={<SampleApp />} />
                            <Route path="/layout" element={<LayoutDemo />} />
                            <Route path="/components" element={<MUIComponentsDemo />} />
                        </Route>
                        <Route path="/app-shell" element={<AppShellDemo />} />
                    </Routes>
            </BrowserRouter>
        </>
    )
}

// This small component wraps the <Outlet> with the AppNav and a Container.
// This is just to provide a consistent layout for the intro pages.
// The Outlet is where the current page's content will be rendered.
function MuiIntroDemo() {
    return (
        <>
            <AppNav />
            <Container sx={{ py: 4 }}>
                <Outlet />
            </Container>
        </>
    );
}

export default App
