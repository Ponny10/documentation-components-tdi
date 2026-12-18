import { requestApi } from 'utils/requestAPI';
import type { _EmpresaLogin, _RequestLogin, _ResponseApiLogin } from 'models/auth/login';

export const authRequest = {
    getEmpresaLogin: async (): Promise<_ResponseApi<_EmpresaLogin>> =>
        requestApi<_EmpresaLogin>({
            method: 'GET',
            target: 'api/Empresa/UnidadMedica',
        }),
    signIn: async (credentials: _RequestLogin): Promise<_ResponseApi<_ResponseApiLogin>> =>
        requestApi<_ResponseApiLogin>({
            data: credentials,
            isLoading: true,
            method: 'POST',
            target: 'auth/login',
            textLoading: 'Validando sus datos, espere un momento por favor.',
        }),
    singOut: async () =>
        requestApi({
            isLoading: true,
            method: 'DELETE',
            target: 'auth/logout',
            textLoading: 'Cerrando sesión, espere un momento por favor.',
        }),
    refresAccesToken: async (token: string) =>
        requestApi({
            data: { refreshToken: token },
            method: 'POST',
            skipAuthRefresh: true,
            target: 'auth/refreshaccesstoken',
        }),
};
