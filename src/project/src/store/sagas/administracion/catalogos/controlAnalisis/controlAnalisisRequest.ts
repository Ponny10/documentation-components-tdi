import { requestApi } from 'src/utils/requestAPI';
import type {
    _ControlAnalisisFilters,
    _ControlAnalisisResponse,
} from 'models/administracion/catalogos/controlAnalisis';

const buildQuery = (filters: _ControlAnalisisFilters) => {
    const query = new URLSearchParams();

    if (filters.controlId > 0) query.append('ControlId', filters.controlId.toString());
    if (filters.lote.trim()) query.append('Lote', filters.lote.trim());
    if (filters.codigoExamen.trim()) query.append('CodigoExamen', filters.codigoExamen.trim());
    if (filters.fechaInicio) query.append('FechaInicio', filters.fechaInicio);
    if (filters.fechaFin) query.append('FechaFin', filters.fechaFin);

    return query.toString();
};

export const controlAnalisisRequest = {
    search: async (
        filters: _ControlAnalisisFilters,
    ): Promise<_ResponseApi<{ data: _ControlAnalisisResponse }>> =>
        requestApi({
            method: 'GET',
            target: `api/ControlAnalisis/Search?${buildQuery(filters)}`,
            isLoading: true,
            textLoading: 'Obteniendo analisis de control de calidad',
        }),
};
