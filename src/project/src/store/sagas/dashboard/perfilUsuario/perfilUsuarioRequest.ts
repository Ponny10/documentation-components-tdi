import type { _PerfilUsuario, _PerfilUsuarioRequest } from 'models/general/perfilUsuario';
import { requestApi } from 'src/utils/requestAPI';

const baseUrl = 'api/Usuario';
const baseUrlAuth = 'api/UsuarioAuth';

export const perfilUsuarioRequest = {
    search: async (id: number): Promise<_ResponseApi<_PerfilUsuario>> => {
        return requestApi<_PerfilUsuario>({
            method: 'GET',
            target: `${baseUrl}/${id}`,
        });
    },

    verificarContrasenia: async (password: string): Promise<_ResponseApi<void>> => {
        return requestApi<void>({
            method: 'POST',
            target: `${baseUrlAuth}/ValidatePassword`,
            data: {
                contraseña: password,
            },
        });
    },

    changePassword: async (params: _PerfilUsuarioRequest): Promise<_ResponseApi<void>> => {
        return requestApi<void>({
            method: 'PATCH',
            target: `${baseUrlAuth}/ChangePassword`,
            data: params,
        });
    },

    searchByToken: async (): Promise<_ResponseApi<_PerfilUsuario>> => {
        return requestApi<_PerfilUsuario>({
            method: 'GET',
            target: `${baseUrl}/ByToken`,
        });
    },
};
