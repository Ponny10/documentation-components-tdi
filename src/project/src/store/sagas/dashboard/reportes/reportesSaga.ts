import type { _ReportsResponse } from "models/dashboard/reports";
import { call, put, takeLatest } from "redux-saga/effects";
import { reportesRequest } from "./reportesRequest";
import { actions } from "store/slices";


function* getReportes() {
    try {
        const response: _ResponseApi<_ReportsResponse> = yield call(reportesRequest.getReports);

        if (response.success) {
            yield put(actions.dashboard.reports.setReports(response.data));
        } else {
            yield put(
                actions.general.setToast({
                    id: Date.now(),
                    message: 'Error al obtener los reportes del sistema',
                    type: 'error',
                }),
            );
        }
    } catch (error) {
        console.log('Error get reportes ', error);
    }
}

export function* watchReportsSagas() {
    yield takeLatest(actions.dashboard.reports.getReports.type, getReportes);
}