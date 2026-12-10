import { useDispatch, useSelector } from 'react-redux';
import type { RootState } from './rootState';
import type { AppDispatch } from './store';

/*
    Components import these hooks instead of the plain useDispatch/useSelector.

    In this way, types are always applied.
*/

// Knows the shape of the whole state tree, so `state.` autocompletes
export const useAppSelector = useSelector.withTypes<RootState>();

// Knows every action creator AND thunk (like fetchProducts)
export const useAppDispatch = useDispatch.withTypes<AppDispatch>();