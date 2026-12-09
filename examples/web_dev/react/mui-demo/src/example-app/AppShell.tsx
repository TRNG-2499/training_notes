import { useState } from 'react';
import type { ReactNode } from 'react';
import { Link as RouterLink } from 'react-router-dom';

// MUI Components
import AppBar from '@mui/material/AppBar';
import Toolbar from '@mui/material/Toolbar';
import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';
import IconButton from '@mui/material/IconButton';
import Drawer from '@mui/material/Drawer';
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemIcon from '@mui/material/ListItemIcon';
import ListItemText from '@mui/material/ListItemText';
import Badge from '@mui/material/Badge';
import Divider from '@mui/material/Divider';
import useMediaQuery from '@mui/material/useMediaQuery';
import { useTheme } from '@mui/material/styles';

// MUI Icons
import MenuIcon from '@mui/icons-material/Menu';
import DashboardIcon from '@mui/icons-material/Dashboard';
import InboxIcon from '@mui/icons-material/Inbox';
import SettingsIcon from '@mui/icons-material/Settings';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';

// Other Components in this Demo
import AccountMenu from './AccountMenu';
import DashboardView from './DashboardView';
import InboxView from './InboxView';
import SettingsView from './SettingsView';

/*
    This Component is a "shell" for an example app built using MUI. 
    It has an AppBar, a Drawer, and a main content area.

    Review the associated components (AccountMenu, DashboardView, 
    InboxView, SettingsView) to see how they work.

    Note: This demo showcases a common pattern for building a 
    responsive app with MUI - each component is a separate file, and
    the AppShellDemo component orchestrates them.
*/

// The drawer's width is fixed, so we can use it in multiple 
// places (AppBar, Drawer, main content).
const DRAWER_WIDTH = 240;

// A union type lists every valid section. This way TypeScript will flag
// a typo i.e. setSection('dashbord') at compile time.
type SectionId = 'dashboard' | 'inbox' | 'settings';

// Navigation described as data (Same idea as AppNav). Adding a 
// page = adding one object here.
const navItems: { id: SectionId; label: string; icon: ReactNode; badge?: number }[] = [
    { id: 'dashboard', label: 'Dashboard', icon: <DashboardIcon /> },
    { id: 'inbox', label: 'Inbox', icon: <InboxIcon />, badge: 3 },
    { id: 'settings', label: 'Settings', icon: <SettingsIcon /> },
];

// Main Component for this Example: the shell (AppBar + Drawer + main content)
export default function AppShellDemo() {
    const theme = useTheme();
    const isDesktop = useMediaQuery(theme.breakpoints.up('md'));

    // State
    const [mobileOpen, setMobileOpen] = useState(false);            // drawer on mobile
    const [section, setSection] = useState<SectionId>('dashboard'); // current "page"

    const currentLabel = navItems.find((item) => item.id === section)?.label;

    // Choosing a section also closes the drawer on mobile.
    const handleNavigate = (id: SectionId) => {
        setSection(id);
        if (!isDesktop) setMobileOpen(false);
    };

    // Drawer contents 
    // Defined once and reused, whichever drawer variant is showing.
    const drawerContent = (
        <>
            {/* A Toolbar is the same height as the AppBar, so putting the brand
          name in a Toolbar lines the drawer header up with the AppBar. */}
            <Toolbar>
                <Typography variant="h6" component="div" color="primary">
                    MUI TeamHub
                </Typography>
            </Toolbar>
            <Divider />

            <List component="nav" aria-label="main sections">
                {navItems.map((item) => (
                    <ListItem key={item.id} disablePadding>
                        {/* "selected" highlights the current section using theme colors. */}
                        <ListItemButton
                            selected={section === item.id}
                            onClick={() => handleNavigate(item.id)}
                        >
                            <ListItemIcon>
                                {/* Badge (Data Display) adds a count bubble. color="secondary" → amber.
                    When badge is undefined, nothing is shown. */}
                                <Badge badgeContent={item.badge} color="secondary">
                                    {item.icon}
                                </Badge>
                            </ListItemIcon>
                            <ListItemText primary={item.label} />
                        </ListItemButton>
                    </ListItem>
                ))}
            </List>

            {/* The drawer's paper is a flex column, so a growing Box pushes
          everything after it to the bottom. */}
            <Box sx={{ flexGrow: 1 }} />

            <Divider />
            <List>
                <ListItem disablePadding>
                    {/* component={RouterLink}: an MUI list item that navigates with
              React Router. Same pattern as the buttons in AppNav.tsx. */}
                    <ListItemButton component={RouterLink} to="/">
                        <ListItemIcon><ArrowBackIcon /></ListItemIcon>
                        <ListItemText primary="Back to demos" />
                    </ListItemButton>
                </ListItem>
            </List>
        </>
    );

    return (
        // Root layout: a flex row → [ nav drawer | main content ]
        <Box sx={{ display: 'flex', minHeight: '100vh' }}>
            {/* APP BAR (Surfaces)
                position="fixed" pins it to the top. On desktop we shrink it and
                shift it right so it sits beside the permanent drawer, not over it.
                Responsive sx values: { md: ... } only applies at 900px and up. 
            */}
            <AppBar
                position="fixed"
                sx={{
                    width: { md: `calc(100% - ${DRAWER_WIDTH}px)` },
                    ml: { md: `${DRAWER_WIDTH}px` },
                }}
            >
                <Toolbar>
                    {/* Hamburger button: only needed on mobile, where the drawer is hidden. */}
                    {!isDesktop && (
                        <IconButton
                            color="inherit"
                            edge="start"
                            aria-label="open navigation menu"
                            onClick={() => setMobileOpen(true)}
                            sx={{ mr: 2 }}
                        >
                            <MenuIcon />
                        </IconButton>
                    )}

                    {/* flexGrow: 1 fills the space, pushing the account menu to the right. */}
                    <Typography variant="h6" component="div" noWrap sx={{ flexGrow: 1 }}>
                        {currentLabel}
                    </Typography>

                    <AccountMenu onOpenSettings={() => handleNavigate('settings')} />
                </Toolbar>
            </AppBar>

            {/* NAVIGATION DRAWER
                The <nav> Box reserves the drawer's width on desktop, so the main
                content doesn't slide underneath it. On mobile it takes no space.
            */}
            <Box component="nav" sx={{ width: { md: DRAWER_WIDTH }, flexShrink: { md: 0 } }}>
                <Drawer
                    // Desktop: always-visible sidebar. Mobile: slide-in overlay.
                    variant={isDesktop ? 'permanent' : 'temporary'}
                    // A permanent drawer ignores "open"; a temporary one needs it.
                    open={isDesktop || mobileOpen}
                    onClose={() => setMobileOpen(false)} // backdrop click or Esc (mobile only)
                    // '& .MuiDrawer-paper' targets the drawer's inner panel by its CSS class
                    // (class names are listed on each component's API page in the docs).
                    sx={{
                        '& .MuiDrawer-paper': { width: DRAWER_WIDTH, boxSizing: 'border-box' },
                    }}
                >
                    {drawerContent}
                </Drawer>
            </Box>

            {/* MAIN CONTENT */}
            <Box component="main" sx={{ flexGrow: 1, minWidth: 0 }}>
                {/* Spacer: a Toolbar with nothing in it is exactly as tall as the
            AppBar, so content starts below the fixed AppBar instead of behind it. */}
                <Toolbar />

                {/* Container: centered content with a readable maximum width. */}
                <Container maxWidth="lg" sx={{ py: 4 }}>
                    {section === 'dashboard' && <DashboardView />}
                    {section === 'inbox' && <InboxView />}
                    {section === 'settings' && <SettingsView />}
                </Container>
            </Box>
        </Box>
    );
}