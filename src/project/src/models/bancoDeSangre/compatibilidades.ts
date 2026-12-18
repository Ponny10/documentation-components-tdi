import type { _OrderColumns } from 'models/administracion/catalogos/baseCatalog';

export type _CompatibilidadesLocalUI = {
    fragmentacionId: number;
    donadorNombre: string;
    solicitudFk: number;
    grupoSanguineoDisponenteFk: number;
    grupoRhDisponenteFk: number;
    grupoSanguineoDisponente: string;
    grupoRhDisponente: string;
    bolsaClave: string;
    componenteFk: number;
    componente: string;
    volumen: number;
    fechaExtraccion: string;
    fechaCaducidad: string;
    ordenFk?: number;
    ordenClave?: string;
    compatible: boolean;
    transfundida: boolean;
};

export type _GetCompatibilidadesColumnsProps = {
    orderColumns: _OrderColumns[];
};
