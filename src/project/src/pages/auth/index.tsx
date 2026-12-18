import { useEffect } from 'react';

import { useDispatch, useSelector } from 'react-redux';

import { authActions } from 'store/slices/auth';
import { Divider } from 'components/Divider';
import FormLogin from 'pages/auth/FormLogin';
import { Image } from 'components/Image';
import { Text } from 'components/Text';
import type { RootState } from 'store/index';

export function Login() {
    const dispatch = useDispatch();
    const { image, nombreComercial } = useSelector(
        (state: RootState) => state.auth.log.empresaLogin,
    );

    useEffect(() => {
        dispatch(authActions.log.getEmpresaLogin());
    }, [dispatch]);

    return (
        <div className="flex items-center justify-center bg-[url('/assets/backgroundCIBank.jpg')] bg-cover bg-no-repeat bg-center w-screen h-screen overflow-hidden fixed inset-0 z-[1]">
            <div className="w-[34rem] rounded-md bg-white p-4 flex justify-center flex-col shadow-lg">
                <div className="flex items-center gap-4 rounded-xl border border-base-200 px-5 py-4 mb-4">
                    <Image
                        src={image ?? '/assets/logoCIBank.min.png'}
                        className="w-20 h-20 rounded-xl object-contain border border-base-200 p-1.5 bg-base-50 shrink-0"
                    />
                    <div className="flex flex-col justify-center min-w-0">
                        <Image
                            src="/assets/logoCIBank.png"
                            className="w-64 h-12 object-contain mb-2"
                        />
                        <Text
                            className="text-base-600 font-semibold text-sm leading-tight tracking-wide uppercase"
                            custom
                            text={nombreComercial || 'CIBank Web'}
                        />
                    </div>
                </div>
                <Text
                    className="text-base-700 font-bold text-2xl mb-1"
                    custom
                    text="Ingreso al Sistema"
                />
                <Divider className="mb-2" />
                <FormLogin />
                <Text
                    className="mt-3 text-center text-xs font-medium text-base-500"
                    custom
                    text="Versión del sistema: 1.0.0"
                />
            </div>
            <div className="fixed bottom-3 right-3 rounded-md border border-base-200 bg-white/95 px-3 py-2 text-xs font-semibold text-base-600 shadow-md">
                Idioma: Español (🇲🇽) 
            </div>
        </div>
    );
}
