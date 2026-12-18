import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

import type {
    _OrderColumnsRequest,
    _OrderColumnsResponse,
} from 'models/administracion/catalogos/baseCatalog';
import type { _Perfil, _PerfilState } from 'models/general/perfil';

const initialState: _PerfilState = {
    orderColumns: [],
    perfilCombo: null,
    response: {
        data: {
            info: {
                count: 0,
                pages: 0,
                currentPage: 1,
                pageSize: 10,
                next: '',
                prev: '',
            },
            results: [],
        },
        metadata: {
            vista: {
                id: 0,
                nombre: '',
            },
        },
    },
};

export const perfilSlice = createSlice({
    initialState,
    name: 'perfil',
    reducers: {
        getCombo: () => undefined,
        setPerfilCombo: (state, action: PayloadAction<_ItemCatalog[]>) => {
            state.perfilCombo = action.payload;
        },
    },
});

export const perfilActions = perfilSlice.actions;
