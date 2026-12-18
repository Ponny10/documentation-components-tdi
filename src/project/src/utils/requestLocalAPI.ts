import environment from 'environment/index';
import { stopLoading,showMessage } from 'store/index';

export const requestLocalApi = async <T>(props: _RequestAPiProps): Promise<_ResponseApi<T>> => {
    const { method, target, data, textLoading } = props;

    textLoading && showMessage({ id: Date.now(), message: textLoading });

    const baseApiUrl = `${environment.urlLocal}/${target}`;
    const headers = new Headers();

    let body: BodyInit | undefined = undefined;

    if (data instanceof FormData) {
        body = data;
    } else if (data) {
        headers.append('Content-Type', 'application/json');
        body = JSON.stringify(data);
    }

    const response = await fetch(baseApiUrl, {
        body,
        headers,
        method,
    });

    stopLoading();

    if (response.status === 204 || (response.status === 200 && target.includes('ChangePassword'))) {
        return {
            data: null as T,
            success: true,
            status: response.status,
        };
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
                    message: `CATCH ${response.statusText}` || 'Error inesperado al imprimir.',
                    type: 'http',
                },
            ];
        }

        return {
            success: false,
            errors,
        };
    }

    const json = await response.json();
    return {
        data: json as T,
        success: true,
        status: response.status,
    };
};
