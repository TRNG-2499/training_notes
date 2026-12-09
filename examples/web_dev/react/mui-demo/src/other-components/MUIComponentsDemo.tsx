import ArticleHeader from './ArticleHeader';
import IconExamples from './IconExamples';
import NavDrawerDemo from './NavDrawerDemo';
import MenuDemo from './MenuDemo';

export default function MUIComponentsDemo() {
    return (
        <>
            <h1>Typography</h1>
            <ArticleHeader />
            <h1>MUI Icons</h1>
            <IconExamples />
            <h1>NavDrawer</h1>
            <NavDrawerDemo />
            <h1>Menu</h1>
            <MenuDemo />
        </>
    );
}