import Box from '@mui/material/Box';

function BoxBasics() {
    return (
        <Box
            component="section"
            sx={{
                p: 3,                      // padding: 3 x 8px = 24px on all sides
                mt: 2,                     // margin-top: 16px
                bgcolor: 'grey.100',       // light grey from the theme's palette
                border: 1,                 // 1px solid border...
                borderColor: 'divider',    // ...in the theme's standard divider color
                borderRadius: 2,           // 2 x the theme's base radius (4px) = 8px
            }}
        >
            Content inside a styled section.
        </Box>
    );
}

// A Box can be used as a Flex container:
export function FlexRow() {
    return (
        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 2 }}>
            <span>Left</span>
            <span>Right</span>
        </Box>
    );
}

// The best practice is to use Themed spacing and palette keys. e.g. "primary.contrastText"
// automatically picks a text color that's readable on top of the primary color.
export function ThemedCard() {
    return (
        <Box sx={{ p: 3, bgcolor: 'primary.main', color: 'primary.contrastText' }}>
            Theme-aware card
        </Box>
    );
}

export default BoxBasics;