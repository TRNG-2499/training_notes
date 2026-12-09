/*
    This file is a top-navigation bar for this MUI Demo. 
    It uses MUI's AppBar + Button, wit React Router's NavLink
    to handle the actual navigation between different pages.
*/
import { NavLink } from 'react-router-dom';
import AppBar from '@mui/material/AppBar';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import Stack from '@mui/material/Stack';

// Edit this list to add, remove or rename pages.
// "path" must match the <Route path="..."> in App.tsx.
const navLinks = [
    { label: 'Intro', path: '/' },
    { label: 'Layout', path: '/layout' },
    { label: 'Components', path: '/components' }
];

export default function AppNav() {
    return (
        // position="sticky" keeps the bar at the top while the page scrolls.
        <AppBar position="sticky" color="primary">
            <Toolbar sx={{ gap: 2 }}>
                <Typography variant="h6" component="div" sx={{ flexShrink: 0 }}>
                    MUI Demos
                </Typography>

                {/* overflowX: 'auto' lets the links scroll sideways on narrow screens
            instead of wrapping or getting cut off. */}
                <Stack direction="row" spacing={1} sx={{ overflowX: 'auto' }}>
                    {navLinks.map((link) => (
                        // component={NavLink} makes the MUI Button render as a React Router
                        // link: MUI's look, React Router's navigation (no full page reload).
                        // TypeScript knows "to" and "end" are valid because of the component prop.
                        <Button
                            key={link.path}
                            component={NavLink}
                            to={link.path}
                            // "end" makes "/" match ONLY the home page. Without it, Home would
                            // look active on every page, since every path starts with "/".
                            end={link.path === '/'}
                            color="inherit"
                            sx={{
                                whiteSpace: 'nowrap',
                                opacity: 0.8,
                                // NavLink adds an "active" class to the link for the current page.
                                // We use it to highlight where the user is.
                                '&.active': {
                                    opacity: 1,
                                    bgcolor: 'rgba(255, 255, 255, 0.15)',
                                },
                            }}
                        >
                            {link.label}
                        </Button>
                    ))}
                </Stack>
            </Toolbar>
        </AppBar>
    );
}