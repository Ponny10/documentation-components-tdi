import type { _BaseCatalogResponse, _CatalogState } from './baseCatalog';

export type _FallaEquipoLISRequest = {
    descripcion: string;
    equipoLISFk: number;
};

export type _FallaEquipoLISUpdateRequest = _FallaEquipoLISRequest & {
    estatusFallaEquipoLISFk: number;
};

export type _FallaEquipoLIS = _BaseCatalogResponse &
    _FallaEquipoLISUpdateRequest & {
        fallaEquipoLISId: number;
        equipoLISClave: string;
        estatusFallaEquipoLISDescripcion: string;
        estatusFallaEquipoLISColor: string;
    };

export type _TransicionFallaEquipoLIS = 'Cerrar' | 'Cancelar';

export type _FallaEquipoLISSeleccionada = _FallaEquipoLIS & {
    transicion?: _TransicionFallaEquipoLIS;
};

export type _OperacionFallaEquipoLIS =
    | { tipo: 'registrar'; data: _FallaEquipoLISRequest }
    | { tipo: 'editar'; id: number; data: _FallaEquipoLISUpdateRequest }
    | { tipo: 'cambiarEstatus'; id: number; transicion: _TransicionFallaEquipoLIS };

export type _EstadoOperacionFallaEquipoLIS = 'inactiva' | 'enCurso' | 'exitosa';

export type _FallaEquipoLISState = _CatalogState<_FallaEquipoLIS> & {
    busqueda: string;
    estadoOperacion: _EstadoOperacionFallaEquipoLIS;
    fallaIdEnviandoCorreo: number | null;
};
