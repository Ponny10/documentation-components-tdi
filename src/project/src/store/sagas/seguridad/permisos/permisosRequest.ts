import { requestApi } from 'src/utils/requestAPI';
import type { _SavePermisos } from 'models/seguridad/permisos';

export const permisosRequest = {
    getPerfil: async () =>
        requestApi({
            method: 'GET',
            target: 'api/Perfil/Combo',
        }),
    getPermisos: async (perfilId: number) =>
        requestApi({
            method: 'GET',
            target: `api/MenuPerfil/Permission/${perfilId}`,
        }),
    savePermisos: async ({ idPerfil, permisos }: _SavePermisos) =>
        requestApi({
            method: 'PUT',
            target: `api/MenuPerfil/Permission/${idPerfil}`,
            data: permisos,
        }),
};
