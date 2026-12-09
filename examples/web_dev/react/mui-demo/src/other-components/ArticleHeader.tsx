import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';

export default function ArticleHeader() {
    return (
        <Box sx={{ py: 3 }}>
            {/* variant controls the LOOK, component controls the ELEMENT.
                This renders a real <h1> (good for accessibility and SEO)
                but uses the smaller h4 styling.
            */}
            <Typography variant="h4" component="h1" gutterBottom>
                Typography is the primary way to style text using MUI. 
            </Typography>

            {/* color reads from the theme. "text.secondary" is a muted grey by default */}
            <Typography variant="subtitle1" color="text.secondary" gutterBottom>
                This is a subtitle. It uses the theme's "text.secondary" color
            </Typography>

            {/* body1 is the default variant, so variant could be omitted here. Renders a <p>. */}
            <Typography variant="body1">
                This is a body1 variant. Typography pulls font sizes, weights and line heights from the theme.
            </Typography>

            {/* overline: small, uppercase label text. color="primary" from our theme. */}
            <Typography variant="overline" color="primary">
                This is the overline variant. It is small, uppercase text, and uses the theme's primary color.
            </Typography>
        </Box>
    );
}