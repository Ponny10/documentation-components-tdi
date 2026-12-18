import { lazy, Suspense, useCallback } from 'react';

import { useDispatch, useSelector } from 'react-redux';

import { actions } from 'store/slices';
import { Inactivity } from 'pages/auth/inactivity';
import { Loading } from 'components/Loading';
import { Login } from 'pages/auth';
import ModalWarnings from 'src/shared/general/ModalWarnings';
import SonnerToastAdapter from 'src/shared/general/SonnerToastAdapter';
import { ensureAuthenticatedShell } from 'store/index';
import type { RootState } from 'store/index';
import type { _Toast } from 'models/components/toast';

const AuthenticatedDashboard = lazy(async () => {
    const [dashboard] = await Promise.all([
        import('./AuthenticatedDashboard'),
        ensureAuthenticatedShell(),
    ]);
    return dashboard;
});

export const Navigation = () => {
    const dispatch = useDispatch();
    const isAuthenticated = useSelector((state: RootState) => state.auth.log.isAuthenticated);
    const { toasts, showModalLogout, showWarningsModal } = useSelector(
        (state: RootState) => state.general,
    );
    const handleToastLinkAction = useCallback(
        (linkAction: NonNullable<_Toast['linkAction']>) => {
            if (linkAction.path !== 'laboratorio') return;

            dispatch(
                actions.laboratorio.ordenesMultiples.setFilters({
                    folio: linkAction.value,
                    ingreso: '',
                    paciente: '',
                    bolsaClave: '',
                    bolsaClaveDesde: '',
                    bolsaClaveHasta: '',
                    unidadMedicaId: 0,
                    tipoOrdenId: 0,
                    estudioId: 0,
                    fechaCreoInicio: null,
                    fechaCreoFin: null,
                    esExterno: false,
                    enviada: false,
                }),
            );
            dispatch(actions.laboratorio.ordenesMultiples.setCurrentPage(1));
            dispatch(
                actions.dashboard.tabs.addTab({ path: linkAction.path, label: 'Solicitudes' }),
            );
        },
        [dispatch],
    );

    return (
        <>
            <SonnerToastAdapter
                toasts={toasts}
                onDismiss={(id) => dispatch(actions.general.removeToast(id))}
                onLinkAction={handleToastLinkAction}
            />
            {showModalLogout && <Inactivity isOpen={showModalLogout} />}
            {showWarningsModal && <ModalWarnings />}
            {isAuthenticated ? (
                <Suspense fallback={<Loading />}>
                    <AuthenticatedDashboard />
                </Suspense>
            ) : (
                <Login />
            )}
        </>
    );
};
