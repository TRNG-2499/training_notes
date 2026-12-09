import BoxBasics, { FlexRow, ThemedCard } from './BoxBasics';
import ContainerArticle from './ContainerArticle';
import StackSignupForm, { Toolbar } from './StackSignupForm';
import GridDashboard from './GridDashboard';

export default function LayoutDemo() {
    return (
        <>
            <h1>Layout</h1>
            <h2>Box</h2>
            <h3>Box Basics</h3>
            <BoxBasics />
            <h3>Flex Row</h3>
            <FlexRow />
            <h3>Themed Card</h3>
            <ThemedCard />
            <h2>Container</h2>
            <ContainerArticle />
            <h2>Stack</h2>
            <h3>Stack Signup Form</h3>
            <StackSignupForm />
            <h3>Toolbar</h3>
            <Toolbar />
            <h2>Grid</h2>
            <GridDashboard />
        </>
    );
}