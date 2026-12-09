import Stack from '@mui/material/Stack';
import Divider from '@mui/material/Divider';
import Button from '@mui/material/Button';
import TextField from '@mui/material/TextField';

// Stack's default direction is "column".
export default function StackSignupForm() {
    return (
        <Stack spacing={2} sx={{ maxWidth: 360 }}>
            <TextField label="Name" />
            <TextField label="Email" type="email" />

            {/* Responsive Design: In this example, the buttons stack
          vertically on phones (xs) and sit side by side from "sm" (600px) up.
          No CSS media queries needed. */}
            <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1}>
                <Button variant="contained">Sign Up</Button>
                <Button variant="text">Cancel</Button>
            </Stack>
        </Stack>
    );
}

export function Toolbar() {
    return (
        <Stack direction="row" spacing={2} divider={<Divider orientation="vertical" flexItem />}>
            <Button>Cut</Button>
            <Button>Copy</Button>
            <Button>Paste</Button>
        </Stack>
    );
}