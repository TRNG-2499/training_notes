import { Fragment } from 'react';
import {Avatar,
    Divider,
    Stack,
    Typography,
    Paper,
    List,
    ListItem,
    ListItemButton,
    ListItemAvatar,
    ListItemText
} from '@mui/material';

// Sample data for the Inbox view component
const messages = [
    { from: 'Jordan Lee', subject: 'Sprint planning notes', preview: 'Here are the notes from today…' },
    { from: 'Priya Shah', subject: 'Code review request', preview: 'Could you take a look at my PR…' },
    { from: 'Sam Rivera', subject: 'Lunch on Friday?', preview: 'A few of us are heading out…' },
];

export default function InboxView() {
    return (
        <Stack spacing={2}>
            <Typography variant="h4" component="h1">Inbox</Typography>

            {/* padding: 0 lets the List sit flush inside the Paper. */}
            <Paper sx={{ p: 0 }}>
                <List disablePadding>
                    {messages.map((msg, index) => (
                        // Fragment groups the divider + item without adding an extra element
                        // (i.e. a <div> directly inside a <ul> would be invalid HTML).
                        <Fragment key={msg.subject}>
                            {/* Divider between items, but not above the first one. */}
                            {index > 0 && <Divider component="li" />}
                            <ListItem disablePadding>
                                <ListItemButton>
                                    <ListItemAvatar>
                                        {/* Avatar shows initials. bgcolor uses our amber secondary color. */}
                                        <Avatar sx={{ bgcolor: 'secondary.main' }}>
                                            {msg.from.split(' ').map((part) => part[0]).join('')}
                                        </Avatar>
                                    </ListItemAvatar>
                                    {/* primary/secondary give two lines of text with built-in styling. */}
                                    <ListItemText
                                        primary={`${msg.from} · ${msg.subject}`}
                                        secondary={msg.preview}
                                    />
                                </ListItemButton>
                            </ListItem>
                        </Fragment>
                    ))}
                </List>
            </Paper>
        </Stack>
    );
}