import {
    Stack,
    Box,
    Typography,
    Alert,
    Grid,
    Paper
} from '@mui/material';

// MUI Icons used in this Component
import PeopleIcon from '@mui/icons-material/People';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import AttachMoneyIcon from '@mui/icons-material/AttachMoney';
import TaskAltIcon from '@mui/icons-material/TaskAlt';

// Stats for the dashboard cards. Each has a label, value, and icon.
const stats = [
    { label: 'Active users', value: '1,284', icon: <PeopleIcon /> },
    { label: 'Orders today', value: '76', icon: <ShoppingCartIcon /> },
    { label: 'Revenue', value: '$9,420', icon: <AttachMoneyIcon /> },
    { label: 'Tasks done', value: '18', icon: <TaskAltIcon /> },
];

export default function DashboardView() {
    return (
        <Stack spacing={3}>
            {/* Page title: looks like an h4, but is the page's real <h1>. */}
            <Box>
                <Typography variant="h4" component="h1" gutterBottom>
                    Welcome back, Joseph
                </Typography>
                <Typography color="text.secondary">
                    Here's what's happening with your team today.
                </Typography>
            </Box>

            {/* Alert (Feedback): severity sets the color and icon automatically. */}
            <Alert severity="info">You have 3 unread messages in your inbox.</Alert>

            {/* Grid: 1 card per row on phones, 2 on tablets, 4 on desktops. */}
            <Grid container spacing={2}>
                {stats.map((stat) => (
                    <Grid key={stat.label} size={{ xs: 12, sm: 6, md: 3 }}>
                        {/* Paper (Surfaces): a themed "card" background with a soft shadow. */}
                        <Paper sx={{ p: 2, display: 'flex', alignItems: 'center', gap: 2 }}>
                            {/* Icon "badge": teal background from the theme, readable icon color. */}
                            <Box
                                sx={{
                                    p: 1,
                                    display: 'flex',
                                    borderRadius: 2,
                                    bgcolor: 'primary.main',
                                    color: 'primary.contrastText',
                                }}
                            >
                                {stat.icon}
                            </Box>
                            <Box>
                                <Typography variant="h5" component="p">{stat.value}</Typography>
                                <Typography variant="body2" color="text.secondary">{stat.label}</Typography>
                            </Box>
                        </Paper>
                    </Grid>
                ))}
            </Grid>
        </Stack>
    );
}