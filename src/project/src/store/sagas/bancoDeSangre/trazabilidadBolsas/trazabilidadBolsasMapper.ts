import { formatDateTime } from 'utils/formatDates';
import type {
    _SearchTrazabilidadBolsaResponse,
    _TrazabilidadFragmentacion,
    _TrazabilidadBiometria,
    _TrazabilidadComponente,
    _TrazabilidadTransfusion,
    _TrazabilidadSolicitudCompatibilidad,
    _TrazabilidadReservacion,
    _TrazabilidadMovimiento,
} from 'models/bancoDeSangre/trazabilidadBolsas';

const formatTrazabilidadDate = (value: string | null) =>
    value && !Number.isNaN(Date.parse(value)) ? formatDateTime(value) : value;

export const trazabilidadBolsasMapper = {
    movimientosFromApi: (
        response: _ResponseApiData<_TrazabilidadMovimiento>,
    ): _ResponseApiData<_TrazabilidadMovimiento> => ({
        ...response,
        data: {
            ...response.data,
            results: response.data.results.map(
                ({
                    bolsaClave,
                    tipoMovimientoBolsaNombre,
                    fragmentacionClave,
                    componenteClave,
                    analitoClave,
                    analitoDescripcion,
                    usuarioCreo,
                    fechaCreo,
                }) => ({
                    bolsaClave,
                    tipoMovimientoBolsaNombre,
                    fragmentacionClave,
                    componenteClave,
                    analitoClave,
                    analitoDescripcion,
                    usuarioCreo,
                    fechaCreo: formatTrazabilidadDate(fechaCreo),
                }),
            ),
        },
    }),
    reservacionesFromApi: (
        response: _ResponseApiData<_TrazabilidadReservacion>,
    ): _ResponseApiData<_TrazabilidadReservacion> => ({
        ...response,
        data: {
            ...response.data,
            results: response.data.results.map((row) => ({
                ...row,
                fechaCaducidad: formatTrazabilidadDate(row.fechaCaducidad),
                fechaCreo: formatTrazabilidadDate(row.fechaCreo),
            })),
        },
    }),
    solicitudesCompatibilidadFromApi: (
        response: _ResponseApiData<_TrazabilidadSolicitudCompatibilidad>,
    ): _ResponseApiData<_TrazabilidadSolicitudCompatibilidad> => ({
        ...response,
        data: {
            ...response.data,
            results: response.data.results.map((row) => ({
                ...row,
                fechaCreo: formatTrazabilidadDate(row.fechaCreo),
            })),
        },
    }),
    transfusionesFromApi: (
        response: _ResponseApiData<_TrazabilidadTransfusion>,
    ): _ResponseApiData<_TrazabilidadTransfusion> => ({
        ...response,
        data: {
            ...response.data,
            results: response.data.results.map((row) => ({
                ...row,
                fechaTransfusion: formatTrazabilidadDate(row.fechaTransfusion),
            })),
        },
    }),
    componentesFromApi: (
        response: _ResponseApiData<_TrazabilidadComponente>,
    ): _ResponseApiData<_TrazabilidadComponente> => ({
        ...response,
        data: {
            ...response.data,
            results: response.data.results.map((row) => ({
                ...row,
                fechaMovimiento: formatTrazabilidadDate(row.fechaMovimiento),
            })),
        },
    }),
    laboratorioFromApi: (
        response: _ResponseApiData<_TrazabilidadBiometria>,
    ): _ResponseApiData<_TrazabilidadBiometria> => ({
        ...response,
        data: {
            ...response.data,
            results: response.data.results.map((row) => ({
                ...row,
                fechaValido: formatTrazabilidadDate(row.fechaValido),
                fechaGeneraBolsa: formatTrazabilidadDate(row.fechaGeneraBolsa),
            })),
        },
    }),
    fragmentacionesFromApi: (
        response: _ResponseApiData<_TrazabilidadFragmentacion>,
    ): _ResponseApiData<_TrazabilidadFragmentacion> => ({
        ...response,
        data: {
            ...response.data,
            results: response.data.results.map((row) => ({
                ...row,
                fechaFragmentacion: formatDateTime(row.fechaFragmentacion),
            })),
        },
    }),
    fromApi: (response: _SearchTrazabilidadBolsaResponse): _SearchTrazabilidadBolsaResponse => ({
        ...response,
        fechaCreoBolsa: formatDateTime(response.fechaCreoBolsa),
    }),
};
