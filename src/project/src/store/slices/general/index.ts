import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

import type {
    _CatalogStatus,
    _GeneralState,
    _ModalSection,
    _WarningContainer,
} from 'models/general';
import type { _Toast } from 'models/components/toast';

const initialState: _GeneralState = {
    catalogStatus: 'idle',
    loading: {
        count: 0,
    },
    showHelpModal: false,
    showModalLogout: false,
    showWarningsModal: false,
    toasts: [],
    warnings: [],
    warningsModalSections: null,
};

export const generalSlice = createSlice({
    initialState,
    name: 'general',
    reducers: {
        startLoading(state, action: PayloadAction<{ text?: string }>) {
            state.loading.count += 1;
            if (action.payload.text) state.loading.text = action.payload.text;
        },
        stopLoading(state) {
            state.loading.count = Math.max(0, state.loading.count - 1);
            if (state.loading.count === 0) state.loading.text = undefined;
        },
        setToast: (state: _GeneralState, action: PayloadAction<_Toast>) => {
            const index = state.toasts.findIndex((toast) => toast.id === action.payload.id);

            if (index >= 0) {
                state.toasts[index] = action.payload;
                return;
            }

            state.toasts.push(action.payload);
        },
        setShowHelpModal: (state, action: PayloadAction<boolean>) => {
            state.showHelpModal = action.payload;
        },
        setShowModalLogout: (state: _GeneralState, action: PayloadAction<boolean>) => {
            state.showModalLogout = action.payload;
        },
        removeToast: (state: _GeneralState, action: PayloadAction<_Toast['id']>) => {
            state.toasts = state.toasts.filter((toast) => toast.id !== action.payload);
        },
        setWarnings: (state: _GeneralState, action: PayloadAction<_WarningContainer[]>) => {
            state.warnings = action.payload;
        },
        setShowWarningsModal: (state: _GeneralState, action: PayloadAction<boolean>) => {
            state.showWarningsModal = action.payload;
        },
        setWarningsModalSections: (state, action: PayloadAction<_ModalSection[]>) => {
            state.warningsModalSections = action.payload;
        },
        setCatalogStatus: (state, action: PayloadAction<_CatalogStatus>) => {
            state.catalogStatus = action.payload;
        },
    },
});

export const generalActions = generalSlice.actions;
