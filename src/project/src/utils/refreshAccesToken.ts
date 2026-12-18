import { authActions } from 'store/slices/auth';
import { generalActions } from 'store/slices/general';
import { authRequest } from 'store/sagas/auth/logRequest';
import store from 'store/index';

export const refreshAccessToken = async (token: string): Promise<boolean> => {
    try {
        const response: any = await authRequest.refresAccesToken(token);

        if (response.success) {
            store.dispatch(authActions.log.refresAccessToken(response.data));
            return true;
        }
        generalActions.setToast({
            id: Date.now(),
            message: response.errors[0].message,
            type: 'error',
        });
        return false;
    } catch {
        return false;
    }
};
