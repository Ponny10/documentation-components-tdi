import { combineReducers } from '@reduxjs/toolkit';

import { logActions, logSlice } from './logSlice';

export const authActions = {
    log: logActions,
};

export const authReducers = combineReducers({
    log: logSlice.reducer,
});
