import { createTheme } from '@mui/material/styles';

// createTheme merges the options detailed here with MUI's defaults.
// i.e. Anything we DON'T list (spacing, shape, breakpoints, ...) keeps its default value.
const theme = createTheme({
    palette: {
        primary: {
            main: '#00695c',
            light: '#55c9be',
            // light, dark and contrastText are calculated automatically from "main"
        },
        secondary: {
            main: '#ff8f00',
        },
        background: {
            default: '#f5f7f8', // page background (applied by CssBaseline)
            paper: '#d9ceae',   // background for surfaces like Paper, Card, Menu
        },
    },
    typography: {
        // Bolder headings for a stronger visual hierarchy
        h1: { fontWeight: 700 },
        h2: { fontWeight: 700 },
        h3: { fontWeight: 600 },
        
        // MUI buttons are ALL-CAPS by default.
        // textTransform: 'none' is for normal casing.
        button: { textTransform: 'none', fontWeight: 600 },
    },
    components: {
        // App-wide defaults for a specific component.
        // Every <Button> now behaves as if disableElevation were set,
        // so contained buttons look flat.
        MuiButton: {
            defaultProps: {
                disableElevation: true,
            },
        },
    },
});

export default theme;