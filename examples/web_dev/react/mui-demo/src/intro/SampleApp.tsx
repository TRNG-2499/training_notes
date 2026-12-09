import Button, {type ButtonProps} from '@mui/material/Button';
import Stack from '@mui/material/Stack';

/*
    First look at MUI
*/
export default function SampleApp() {
    return (
        // Padding of 4 units around the stack
        <Stack direction="row" spacing={2} sx={{ p: 4 }}>
            <Button variant="text">Text Button</Button>
            <Button variant="outlined">Outlined Button</Button>
            <Button variant="contained">Contained Button</Button>

            {/* 
                'color' pulls from the theme's palette, not a raw CSS color.
            
                Changes to the theme will automatically update the button colors.
            */}
            <Button variant="contained" color="success">Save</Button>
            <Button variant="outlined" color="error" disabled>Delete</Button>
        </Stack>
    );
}

/*
    A Best practice when wrapping MUI components is to extend the original 
    component's props and add your own custom props.

    This means that your wrapper will accept all of the normal props of the
    original component, plus any additional custom props you define.
*/
type SaveButtonProps = ButtonProps & {
    isSaving?: boolean;
}

export function SaveButton({isSaving = false, children, ...rest}: SaveButtonProps) {
    return (
        <Button variant="contained" color="success" disabled={isSaving} {...rest}>
            {isSaving ? 'Saving…' : children}
        </Button>
    );
}
/*
    This SaveButton could be used in another component like this:

        <SaveButton isSaving={loading} onClick={handleSave}>Save</SaveButton>

    The implication here is that 'loading' is a boolean based on an asynchronous 
    operation, such as a network request or a file upload.

    'handleSave' is a function that would initiate the asynchronous operation, such
    as sending a network request or uploading a file.
*/