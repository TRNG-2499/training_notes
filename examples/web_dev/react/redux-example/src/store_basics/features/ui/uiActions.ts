export interface ThemeToggledAction {
    type: 'ui/themeToggled';
}

export type UiAction = ThemeToggledAction;

export const themeToggled = (): ThemeToggledAction => ({
    type: 'ui/themeToggled',
});