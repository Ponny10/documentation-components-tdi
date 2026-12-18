// Fetch para formData

import environment from 'environment/index';
import { getAccesToken, getToken, logout } from 'store/index';
import { refreshAccessToken } from './refreshAccesToken';

type UploadRequestProps = {
    method: string;
    target: string;
    data: FormData;
    onUploadProgress?: (progress: number) => void;
    skipAuthRefresh?: boolean;
};

export const uploadRequest = <T>({
    method,
    target,
    data,
    onUploadProgress,
    skipAuthRefresh,
}: UploadRequestProps): Promise<_ResponseApi<T>> => {
    return new Promise((resolve) => {
        const xhr = new XMLHttpRequest();
        const url = `${environment.url}/${target}`;

        xhr.open(method, url, true);

        const token = getToken();
        const accessToken = getAccesToken();

        if (accessToken) {
            xhr.setRequestHeader(
                'Authorization',
                `Bearer ${
                    target.includes('auth/logout') || target.includes('auth/refreshaccesstoken')
                        ? token
                        : accessToken
                }`,
            );
        }

        //  Progreso de subida file
        /* xhr.upload.onprogress = (event) => {
            if (event.lengthComputable && onUploadProgress) {
                const percent = Math.round((event.loaded / event.total) * 100);
                onUploadProgress(percent);
            }
        }; */

        xhr.onload = async () => {
            const status = xhr.status;

            // Manejo de refresh token
            if (status === 401 && !skipAuthRefresh) {
                const refreshed = await refreshAccessToken(token);

                if (refreshed) {
                    const retry = await uploadRequest<T>({
                        method,
                        target,
                        data,
                        onUploadProgress,
                        skipAuthRefresh: true,
                    });

                    resolve(retry);
                    return;
                }

                logout();

                resolve({
                    success: false,
                    errors: [
                        {
                            code: 'Unauthorized',
                            field: '',
                            message: 'Sesión expirada',
                            type: 'auth',
                        },
                    ],
                });
                return;
            }

            // Caso de éxito
            if (status >= 200 && status < 300) {
                let responseData: T | null = null;

                try {
                    responseData = JSON.parse(xhr.response);
                } catch {
                    // puede venir vacío (204)
                }

                resolve({
                    success: true,
                    data: responseData as T,
                    status,
                });
                return;
            }

            // Manejo de errores
            let errors: _ApiErrorItem[] = [];

            try {
                const json = JSON.parse(xhr.response);
                errors = json.errors ?? [];
            } catch {
                errors = [
                    {
                        code: `HTTP_${status}`,
                        field: '',
                        message: xhr.statusText,
                        type: 'http',
                    },
                ];
            }

            resolve({
                success: false,
                errors,
            });
        };

        xhr.onerror = () => {
            resolve({
                success: false,
                errors: [
                    {
                        code: 'NETWORK_ERROR',
                        field: '',
                        message: 'Error de red',
                        type: 'network',
                    },
                ],
            });
        };

        // Enviar data
        xhr.send(data);
    });
};

// COMO UTILIZAR EL REQUEST

/* const handleCreatePatient = async () => {
    const formData = new FormData();

    formData.append('nombre', values.nombre);
    formData.append('apellido', values.apellido);

    formData.append('foto', fotoFile);
    formData.append('huellaDerecha', huellaDerFile);
    formData.append('huellaIzquierda', huellaIzqFile);

    const response = await uploadRequest({
        method: 'POST',
        target: 'patients/create',
        data: formData,
        onUploadProgress: (progress) => {
            setProgress(progress);
        },
    });

    if (!response.success) {
        console.error(response.errors);
    }
};
 */
