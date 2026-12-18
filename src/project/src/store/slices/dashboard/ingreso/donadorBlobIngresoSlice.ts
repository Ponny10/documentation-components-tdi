import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type {
    _DedoDonador,
    _DonadorBlobCreateOrUpdateBody,
    _DonadorBlobGetByDonadorIdResponse,
    _DonadorBlobIngresoState,
    _FingerPrintMode,
} from 'models/dashboard/ingreso/donadorBlobIngreso';

const initialState: _DonadorBlobIngresoState = {
    donador: {
        donadorFeaturessetId: 0,
        dedoFk: 0,
        dedo: '',
        donadorFk: 0,
        donador: '',
        donadorFotoId: 0,
        fotoDonador: '',
    },
    dedoDonador: {
        dedo: '',
        dedoFk: 0,
    },
    dedoFkBD: null,
    fingerprintMode: null,
    fingerPrintsBase64Array: [],
    fotoModificada: false,
};

export const donadorBlobIngresoSlice = createSlice({
    initialState,
    name: 'donadorBlob',
    reducers: {
        getDonador: (_state, _action) => undefined,
        setDonador: (state, action) => {
            state.donador = {
                ...action.payload,
            };
        },
        createOrUpdateDonadorBlob: (
            _state,
            _action: PayloadAction<_DonadorBlobCreateOrUpdateBody>,
        ) => {},
        setFingerPrintsBase64Array: (state, action: PayloadAction<string[]>) => {
            state.fingerPrintsBase64Array = action.payload;
        },
        getDonadorBlobById: (_state, _action: PayloadAction<number>) => undefined,
        setDonadorBlob: (state, action) => {
            const data = action.payload;
            state.donador = {
                ...initialState.donador,
                ...data,
                fotoDonador: data.imagen ?? '',
            };
            state.fotoModificada = false; // lo que viene de la BD no cuenta como cambio
        },
        setDedoFkBD: (state, action: PayloadAction<number>) => {
            state.dedoFkBD = action.payload;
        },
        setDedoDonador: (state, action: PayloadAction<_DedoDonador>) => {
            state.dedoDonador = action.payload;
        },
        setFotoDonador: (state, action: PayloadAction<string>) => {
            state.donador.fotoDonador = action.payload;
            state.fotoModificada = true;
        },
        setFingerprintMode: (state, action: PayloadAction<_FingerPrintMode>) => {
            state.fingerprintMode = action.payload;
        },
        resetFingerprintSession: (state) => {
            Object.assign(state, {
                dedoDonador: initialState.dedoDonador,
                dedoFkBD: initialState.dedoFkBD,
                fingerprintMode: initialState.fingerprintMode,
                fingerPrintsBase64Array: initialState.fingerPrintsBase64Array,
            });
        },
        resetDonadorBlob: () => initialState,
    },
});

export const donadorBlobIngresoActions = donadorBlobIngresoSlice.actions;
