import { useState } from 'react';
import type { MouseEvent } from 'react';
import IconButton from '@mui/material/IconButton';
import Menu from '@mui/material/Menu';
import MenuItem from '@mui/material/MenuItem';
import ListItemIcon from '@mui/material/ListItemIcon';
import ListItemText from '@mui/material/ListItemText';
import Divider from '@mui/material/Divider';
import AccountCircleIcon from '@mui/icons-material/AccountCircle';
import PersonIcon from '@mui/icons-material/Person';
import LogoutIcon from '@mui/icons-material/Logout';

export default function MenuDemo() {
    // anchorEl holds the element the menu attaches to, or null when closed.
    //    The type annotation tells TypeScript it can be either.
    const [anchorEl, setAnchorEl] = useState<HTMLElement | null>(null);
    const open = Boolean(anchorEl); // open whenever there's an anchor

    // On click, save the clicked button. The menu will appear next to it.
    const handleOpen = (event: MouseEvent<HTMLElement>) => {
        setAnchorEl(event.currentTarget);
    };

    // Closing = clearing the anchor.
    const handleClose = () => {
        setAnchorEl(null);
    };

    return (
        <>
            {/*
                Accessibility wiring between the button and the menu:
                    aria-controls -> which element this button controls
                    aria-haspopup -> tells screen readers a pop-up will open
                    aria-expanded -> whether it's currently open 
            */}
            <IconButton
                id="account-button"
                aria-label="account settings"
                aria-controls={open ? 'account-menu' : undefined}
                aria-haspopup="true"
                aria-expanded={open ? 'true' : undefined}
                onClick={handleOpen}
                color="primary"
            >
                <AccountCircleIcon />
            </IconButton>

            <Menu
                id="account-menu"
                anchorEl={anchorEl}
                open={open}
                onClose={handleClose} // fires on outside click or Esc
                // slotProps.list passes props to the menu's inner list element.
                // Here it labels the list with the button that opened it.
                slotProps={{ list: { 'aria-labelledby': 'account-button' } }}
                // Optional: open below the button, aligned to its right edge.
                anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
                transformOrigin={{ vertical: 'top', horizontal: 'right' }}
            >
                {/* Each MenuItem closes the menu after its action.
            In a real app, you'd also navigate or call an API here. */}
                <MenuItem onClick={handleClose}>
                    <ListItemIcon><PersonIcon fontSize="small" /></ListItemIcon>
                    <ListItemText>Profile</ListItemText>
                </MenuItem>
                <Divider />
                <MenuItem onClick={handleClose}>
                    <ListItemIcon><LogoutIcon fontSize="small" /></ListItemIcon>
                    <ListItemText>Log out</ListItemText>
                </MenuItem>
            </Menu>
        </>
    );
}

// INTERMEDIATE HINT: if a component has several menus, each one needs its own
// anchorEl state. A small custom hook (e.g., useMenu()) that returns
// { anchorEl, open, handleOpen, handleClose } keeps that from getting repetitive.