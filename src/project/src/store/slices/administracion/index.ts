import { combineReducers } from '@reduxjs/toolkit';

import { catalogosActions, catalogosReducers } from 'store/slices/administracion/catalogos';

export const administracionActions = {
    catalogos: catalogosActions,
};

export const administracionReducers = combineReducers({
    catalogos: catalogosReducers,
});
