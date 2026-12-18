import environment from 'environment/index';
import { getAccesToken, getToken, logout, startLoading, stopLoading } from 'store/index';
import { refreshAccessToken } from './refreshAccesToken';

export const requestApi = async <T>(props: _RequestAPiProps): Promise<_ResponseApi<T>> => {
    const { method, target, data, isLoading, textLoading, skipAuthRefresh, responseType } = props;

    startLoading(
        isLoading === undefined ? undefined : (textLoading ?? 'Cargando, espere un momento.'),
    );

    try {
        const baseApiUrl = `${environment.url}/${target}`;
        const headers = new Headers();
        let body: BodyInit | undefined = undefined;

        if (data instanceof FormData) {
            body = data;
        } else if (data) {
            headers.append('Content-Type', 'application/json');
            body = JSON.stringify(data);
        }

        const token = getToken();
        const accesToken = getAccesToken();

        if (accesToken) {
            headers.append(
                'Authorization',
                `Bearer ${target.includes('auth/logout') || target.includes('auth/refreshaccesstoken') ? token : accesToken}`,
            );
        }

        const response = await fetch(baseApiUrl, { body, headers, method });

        if (response.status === 401 && !skipAuthRefresh) {
            const refresedToken = await refreshAccessToken(token);
            if (refresedToken) {
                return requestApi<T>({ ...props, skipAuthRefresh: true });
            }
            logout();
            return {
                success: false,
                errors: [
                    {
                        code: 'Unauthorized',
                        field: '',
                        message: 'Sesión expirada',
                        type: 'auth_refresh_sesion',
                    },
                ],
            };
        }

        if (
            response.status === 204 ||
            (response.status === 200 && target.includes('ChangePassword'))
        ) {
            return { data: null as T, success: true, status: response.status };
        }

        if (!response.ok) {
            let errors: _ApiErrorItem[] = [];
            try {
                const json = await response.json();
                errors = json.errors ?? [];
            } catch {
                errors = [
                    {
                        code: `HTTP_${response.status}`,
                        field: '',
                        message:
                            `ERROR ${response.statusText} ${response.status} ${response.type}` ||
                            'Error inesperado',
                        type: 'http',
                    },
                ];
            }
            return { success: false, errors };
        }

        if (responseType === 'none') {
            return { data: null as T, success: true, status: response.status };
        }

        const responseData = responseType === 'blob' ? await response.blob() : await response.json();
        return { data: responseData as T, success: true, status: response.status };
    } finally {
        stopLoading();
    }
};

// TODO: Revisar el siguiente fragmento de código para subir archivos.
export const requestApiFile = async (props: {
    method: string;
    target: string;
    formData: FormData;
}): Promise<_ResponseApi<any>> => {
    const { method, target, formData } = props;

    const baseApiUrl = `${environment.url}/${target}`;
    const headers = new Headers();

    // Misma lógica de auth que requestApi
    const token = getToken();
    const accesToken = getAccesToken();

    if (accesToken) {
        headers.append('Authorization', `Bearer ${accesToken}`);
    }

    try {
        const response = await fetch(baseApiUrl, {
            method,
            body: formData,
            headers,
        });

        // Manejar 401 igual que en requestApi
        if (response.status === 401) {
            const refreshed = await refreshAccessToken(token);

            if (refreshed) {
                return requestApiFile(props); // reintentar con nuevo token
            }

            logout();
            return {
                success: false,
                errors: [
                    {
                        code: 'Unauthorized',
                        field: '',
                        message: 'Sesión expirada',
                        type: 'auth_refresh_sesion',
                    },
                ],
            };
        }

        if (!response.ok) {
            return {
                success: false,
                errors: [{ code: '', field: '', message: '', type: 'error' }],
            };
        }

        const data = await response.json().catch(() => undefined);
        return { success: true, data };
    } catch (error) {
        console.error('Error en requestApiFile:', error);
        return { success: false, errors: [{ code: '', field: '', message: '', type: 'error' }] };
    }
};
