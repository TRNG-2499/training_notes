import { useState } from 'react';
import Box from '@mui/material/Box';
import Drawer from '@mui/material/Drawer';
import Button from '@mui/material/Button';
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemIcon from '@mui/material/ListItemIcon';
import ListItemText from '@mui/material/ListItemText';
import Divider from '@mui/material/Divider';
import HomeIcon from '@mui/icons-material/Home';
import InboxIcon from '@mui/icons-material/Inbox';
import SettingsIcon from '@mui/icons-material/Settings';

// Describing nav items as data keeps the TSX short and easy to extend.
const navItems = [
    { label: 'Home', icon: <HomeIcon /> },
    { label: 'Inbox', icon: <InboxIcon /> },
];

export default function NavDrawerDemo() {
    // The drawer is a CONTROLLED component: we own the open/closed state.
    const [open, setOpen] = useState(false);

    return (
        <>
            <Button variant="contained" onClick={() => setOpen(true)}>
                Open navigation
            </Button>

            {/* 
                open: whether it's showing.
                onClose: called when the user clicks the backdrop or presses Esc.
             
                We respond by updating our state.
                
                anchor="left" is the default. Try "right" or "bottom".
            */}
            <Drawer open={open} onClose={() => setOpen(false)} anchor="left">
                {/* Set the drawer's width with a Box inside it.
            role="presentation" + onClick closes the drawer after a link is chosen. */}
                <Box sx={{ width: 250 }} role="presentation" onClick={() => setOpen(false)}>
                    <List>
                        {navItems.map((item) => (
                            <ListItem key={item.label} disablePadding>
                                {/* ListItemButton makes the whole row clickable, with hover/focus styles. */}
                                <ListItemButton>
                                    <ListItemIcon>{item.icon}</ListItemIcon>
                                    <ListItemText primary={item.label} />
                                </ListItemButton>
                            </ListItem>
                        ))}
                    </List>
                    <Divider />
                    <List>
                        <ListItem disablePadding>
                            <ListItemButton>
                                <ListItemIcon><SettingsIcon /></ListItemIcon>
                                <ListItemText primary="Settings" />
                            </ListItemButton>
                        </ListItem>
                    </List>
                </Box>
            </Drawer>
        </>
    );
}

// NOTE: responsive drawers.
// Many apps show a "permanent" sidebar on desktop and a "temporary" drawer on
// mobile. useMediaQuery + theme breakpoints make the switch easy:
//
//   const theme = useTheme();
//   const isDesktop = useMediaQuery(theme.breakpoints.up('md'));
//   <Drawer variant={isDesktop ? 'permanent' : 'temporary'} ... />
//
// The final app-shell example puts this pattern to work.