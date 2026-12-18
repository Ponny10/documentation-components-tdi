import type { _ResponseApiIngreso, _ResponseApiIngresoApi } from 'models/dashboard/ingreso';
import { formatDateTime } from 'src/utils/formatDates';

export const ingresMapper = {
    fromApi: (data: _ResponseApiIngresoApi): _ResponseApiIngreso => ({
        data: {
            info: data.data.info,
            results: data.data.results.map((value) => ({
                ...value,
                fechaCreo: value.fechaCreo ? formatDateTime(value.fechaCreo) : null,
                fechaModifico: value.fechaModifico ? formatDateTime(value.fechaModifico) : null,
            })),
        },
        metadata: data.metadata,
    }),
};
