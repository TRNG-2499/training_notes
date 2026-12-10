/*
    This file represents Application-wide UI settings that 
    affect every component. Since this impacts many components
    it is a reasonable fit for global Redux state.
*/
export type Theme = 'light' | 'dark';

export interface UiState {
  theme: Theme;
}