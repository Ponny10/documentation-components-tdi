import { combineReducers } from '@reduxjs/toolkit';

import { almacenBolsasActions, almacenBolsasSlice } from './almacenBolsas';
import { descarteBolsasAlmacenActions, descarteBolsasAlmacenSlice } from './descarteBolsasAlmacen';
import { descartesBolsasActions, descartesBolsasSlice } from './descartesBolsas';
import { devolucionComponentesActions, devolucionComponenteSlice } from './devolucionComponentes';
import { egresosExternosActions, egresosExternosSlice } from './egresosExternos';
import {
    egresosExternosPuestoSangradoActions,
    egresosExternosPuestoSangradoSlice,
} from './egresosExternosPuestoSangrado';
import { fragmentacionesActions, fragmentacionesSlice } from './fragmentaciones';
import {
    fragmentacionPediatricaActions,
    fragmentacionPediatricaSlice,
} from './fragmentacionPediatrica';
import { impresionMultipleActions, impresionMultipleSlice } from './impresionMultiple';
import { ingresosExternosActions, ingresosExternosSlice } from './ingresosExternos';
import { irradiacionActions, irradiacionSlice } from './irradiacion';
import { reservacionesActions, reservacionesSlice } from './reservaciones';
import { trazabilidadBolsasActions, trazabilidadBolsasSlice } from './trazabilidadBolsas';

export const bancoDeSangreActions = {
    almacenBolsas: almacenBolsasActions,
    descarteBolsasAlmacen: descarteBolsasAlmacenActions,
    descartesBolsas: descartesBolsasActions,
    devolucionComponentes: devolucionComponentesActions,
    egresosExternos: egresosExternosActions,
    egresosExternosPuestoSangrado: egresosExternosPuestoSangradoActions,
    fragmentaciones: fragmentacionesActions,
    fragmentacionPediatrica: fragmentacionPediatricaActions,
    impresionMultiple: impresionMultipleActions,
    ingresosExternos: ingresosExternosActions,
    irradiacion: irradiacionActions,
    reservaciones: reservacionesActions,
    trazabilidadBolsas: trazabilidadBolsasActions,
};

export const bancoDeSangreReducers = combineReducers({
    almacenBolsas: almacenBolsasSlice.reducer,
    descarteBolsasAlmacen: descarteBolsasAlmacenSlice.reducer,
    descartesBolsas: descartesBolsasSlice.reducer,
    devolucionComponentes: devolucionComponenteSlice.reducer,
    egresosExternos: egresosExternosSlice.reducer,
    egresosExternosPuestoSangrado: egresosExternosPuestoSangradoSlice.reducer,
    fragmentaciones: fragmentacionesSlice.reducer,
    fragmentacionPediatrica: fragmentacionPediatricaSlice.reducer,
    impresionMultiple: impresionMultipleSlice.reducer,
    ingresosExternos: ingresosExternosSlice.reducer,
    irradiacion: irradiacionSlice.reducer,
    reservaciones: reservacionesSlice.reducer,
    trazabilidadBolsas: trazabilidadBolsasSlice.reducer,
});
