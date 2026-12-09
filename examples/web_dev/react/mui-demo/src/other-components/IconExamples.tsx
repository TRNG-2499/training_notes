// Note: you should avoid importing from the package root
// i.e. import { Menu, Home, Favorite } from '@mui/icons-material';
// Importing from the package root can make your dev server much slower
// (it may load thousands of icons), and "Menu" here would collide with
// MUI's Menu component.
import Typography from '@mui/material/Typography';

import MenuIcon from '@mui/icons-material/Menu';
import HomeOutlinedIcon from '@mui/icons-material/HomeOutlined';
import FavoriteIcon from '@mui/icons-material/Favorite';
import SendIcon from '@mui/icons-material/Send';
import DeleteIcon from '@mui/icons-material/Delete';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import IconButton from '@mui/material/IconButton';

export default function IconExamples() {
    return (
        <Stack spacing={2} sx={{ p: 3 }}>
            <Typography variant="body1" gutterBottom>
                Icons are a visual way to communicate meaning and intent.
                View More Icons at: <a href="https://mui.com/material-ui/material-icons/" target="_blank">Material Icons</a>
            </Typography>
            {/* Standalone icons: size with fontSize, color from the theme. */}
            <Stack direction="row" spacing={2} sx={{ alignItems: 'center' }}>
                <HomeOutlinedIcon fontSize="small" />
                <HomeOutlinedIcon />    {/* "medium" is the default */}
                <HomeOutlinedIcon fontSize="large" color="primary" /> {/* teal */}
                <FavoriteIcon color="secondary" />  {/* amber */}
                <FavoriteIcon sx={{ fontSize: 48, color: 'error.main' }} /> {/* custom size via sx */}
            </Stack>

            {/* Icons inside buttons: startIcon / endIcon handle spacing and sizing. */}
            <Stack direction="row" spacing={1}>
                <Button variant="contained" endIcon={<SendIcon />}>Send</Button>
                <Button variant="outlined" color="error" startIcon={<DeleteIcon />}>Delete</Button>
            </Stack>

            {/* Icon-only buttons: IconButton + aria-label.
          Without the label, a screen reader just announces "button". */}
            <Stack direction="row" spacing={1}>
                <IconButton aria-label="open navigation menu">
                    <MenuIcon />
                </IconButton>
                <IconButton aria-label="add to favorites" color="secondary">
                    <FavoriteIcon />
                </IconButton>
            </Stack>
        </Stack>
    );
}