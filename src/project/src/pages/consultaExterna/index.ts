import { lazy } from 'react';

const ConsultaExternaBolsaPage = lazy(() => import('pages/consultaExterna/consultaExternaBolsa'));
const ConsultaExternaDonadorPage = lazy(() => import('pages/consultaExterna/consultaExternaDonador'));
const ConsultaExternaIngresoPage = lazy(() => import('pages/consultaExterna/consultaExternaIngreso'));
const ConsultaExternaPacientePage = lazy(() => import('pages/consultaExterna/consultaExternaPaciente'));

export default {
    ConsultaExternaBolsaPage,
    ConsultaExternaDonadorPage,
    ConsultaExternaIngresoPage,
    ConsultaExternaPacientePage,
};
