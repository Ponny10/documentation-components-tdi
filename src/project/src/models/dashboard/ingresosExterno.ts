import type { _IngresoExterno } from 'models/bancoDeSangre/ingresosExternos';

export type { _IngresoExterno } from 'models/bancoDeSangre/ingresosExternos';

export type _IngresosExternoRequest = {
    page: number;
    pageSize: number;
    busqueda?: string;
};

export type _IngresosExternoResponse = {
    data: _DataCatalog<_IngresoExterno>;
};

export type _IngresosExternoState = {
    response: _IngresosExternoResponse;
    selectedIngreso: _IngresoExterno | null;
};
