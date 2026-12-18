import { requestApi } from 'utils/requestAPI';
import type {
    _EmpresaConfiguracion,
    _EmpresaConfiguracionRequest,
} from 'models/administracion/catalogos/empresa';

export const empresaRequest = {
    getCombo: async (target: string): Promise<_ResponseApi<_ItemCatalog[]>> =>
        requestApi<_ItemCatalog[]>({
            method: 'GET',
            target,
        }),
    getConfiguracion: async (): Promise<_ResponseApi<_EmpresaConfiguracion>> =>
        requestApi<_EmpresaConfiguracion>({
            method: 'GET',
            target: 'api/Empresa/Configuracion',
        }),
    updateConfiguracion: async (
        data: _EmpresaConfiguracionRequest,
    ): Promise<_ResponseApi<_EmpresaConfiguracion>> =>
        requestApi<_EmpresaConfiguracion>({
            data,
            isLoading: true,
            method: 'PUT',
            target: 'api/Empresa/Configuracion',
            textLoading: 'Guardando configuraci\u00F3n de empresa.',
        }),
};
