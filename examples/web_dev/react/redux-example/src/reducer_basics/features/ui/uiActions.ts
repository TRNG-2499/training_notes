/*
    A small new action so the `ui` slice has something to respond to.
    Same pattern as shown before: an interface, a union, and an action creator.
*/
export interface ThemeToggledAction {
    type: 'ui/themeToggled';
}

export type UiAction = ThemeToggledAction;

export const themeToggled = (): ThemeToggledAction => ({
    type: 'ui/themeToggled',
});