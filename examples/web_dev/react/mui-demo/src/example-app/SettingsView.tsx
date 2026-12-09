import { useState } from 'react';
import { 
    Alert,
    Button,
    FormControlLabel,
    Paper,
    Snackbar,
    Stack,
    Switch,
    Typography 
} from '@mui/material';

export default function SettingsView() {
    // Controlled inputs: React state is the source of truth for each switch.
    const [emailAlerts, setEmailAlerts] = useState(true);
    const [weeklySummary, setWeeklySummary] = useState(false);
    const [saved, setSaved] = useState(false); // controls the Snackbar

    return (
        <Stack spacing={2}>
            <Typography variant="h4" component="h1">Settings</Typography>

            {/* maxWidth keeps the form compact on wide screens. */}
            <Paper sx={{ p: 3, maxWidth: 480 }}>
                <Typography variant="h6" component="h2" gutterBottom>
                    Notifications
                </Typography>

                <Stack spacing={1}>
                    {/* FormControlLabel gives the Switch a clickable, accessible text label. */}
                    <FormControlLabel
                        control={
                            <Switch
                                checked={emailAlerts}
                                onChange={(event) => setEmailAlerts(event.target.checked)}
                            />
                        }
                        label="Email alerts"
                    />
                    <FormControlLabel
                        control={
                            <Switch
                                checked={weeklySummary}
                                onChange={(event) => setWeeklySummary(event.target.checked)}
                            />
                        }
                        label="Weekly summary"
                    />
                </Stack>

                {/* Flat (no shadow) and not ALL-CAPS, thanks to our Topic 2 theme. */}
                <Button variant="contained" sx={{ mt: 2 }} onClick={() => setSaved(true)}>
                    Save changes
                </Button>
            </Paper>

            {/* Snackbar (Feedback): a brief, self-dismissing confirmation.
          autoHideDuration closes it after 3 seconds by calling onClose. */}
            <Snackbar open={saved} autoHideDuration={3000} onClose={() => setSaved(false)}>
                <Alert severity="success" variant="filled" onClose={() => setSaved(false)}>
                    Settings saved!
                </Alert>
            </Snackbar>
        </Stack>
    );
}