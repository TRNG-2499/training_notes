import type { AppAction } from '../../app/appAction';
import type { UiState } from './uiTypes';

export const initialUiState: UiState = { theme: 'light' };

export function uiReducer(state: UiState = initialUiState, action: AppAction): UiState {
    switch (action.type) {
        case 'ui/themeToggled':
            return { ...state, theme: state.theme === 'light' ? 'dark' : 'light' };

        default:
            return state;
    }
}