import Grid from '@mui/material/Grid';
import Paper from '@mui/material/Paper';

const cards = ['Revenue', 'Users', 'Orders', 'Returns'];

export default function GridDashboard() {
    return (
        // "container" makes this the grid; spacing sets the gap between cells.
        <Grid container spacing={2}>
            {cards.map((title) => (
                // size controls how many of the 12 columns each item spans:
                //   xs: 12 -> full width on phones (1 per row)
                //   sm: 6  -> half width on tablets (2 per row)
                //   md: 3  -> quarter width on desktops (4 per row)
                <Grid key={title} size={{ xs: 12, sm: 6, md: 3 }}>
                    <Paper sx={{ p: 2 }}>{title}</Paper>
                </Grid>
            ))}
        </Grid>
    );
}