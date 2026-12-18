import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { _ReportsResponse, _ReportState } from "models/dashboard/reports";



const initialState: _ReportState = {
    reports: {
        total: 0,
        reportes: []
    }
}

export const reportsSlice = createSlice({
    initialState,
    name: 'reports',
    reducers: {
        getReports: () => undefined,
        setReports: (state: _ReportState, action: PayloadAction<_ReportsResponse>) => {
            state.reports = {
                reportes: action.payload.reportes,
                total: action.payload.total,
            }
        },
        resetReports: (state: _ReportState) => ({ ...state, reports: state.reports })
    }
})

export const reportsActions = reportsSlice.actions;