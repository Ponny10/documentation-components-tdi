import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { _DonadorFotoIngresoState } from 'models/dashboard/ingreso/donadorFotoIngreso';

const initialState: _DonadorFotoIngresoState = {
    imageBase64: null,
};

export const donadorFotoIngresoSlice = createSlice({
    initialState,
    name: 'donadorFotoIngreso',
    reducers: {
        addImage: (_state, _payload: PayloadAction<string>) => undefined,
        setImageBase64: (state, payload: PayloadAction<string>) => {
            state.imageBase64 = payload.payload;
        },
        getDonadorFotoDonadorById: (_state, _payload: PayloadAction<number>) => undefined,
    },
});

export const donadorFotoIngresoActions = donadorFotoIngresoSlice.actions;
