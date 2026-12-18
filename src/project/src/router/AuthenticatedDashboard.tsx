import { lazy, Suspense, useEffect } from 'react';

import { useDispatch, useSelector } from 'react-redux';

import { actions } from 'store/slices';
import { Sidebar } from 'src/shared/Sidebar';
import { TabContainer } from 'src/shared/Tab/tabContainer';
import { TabOptions } from 'pages/dashboard/perfil/TabsOptions';
import { Tabs } from 'src/shared/Tab';
import { Text } from 'components/Text';
import type { RootState } from 'store/index';

const HelpModal = lazy(() =>
    import('pages/ayuda/HelpModal').then(({ HelpModal }) => ({ default: HelpModal })),
);

export default function AuthenticatedDashboard() {
    const { menus, unidadMedica, empresaLogin } = useSelector((state: RootState) => state.auth.log);
    const { tabs, activeTab, activeChild } = useSelector(
        (state: RootState) => state.dashboard.tabs,
    );
    const showHelpModal = useSelector((state: RootState) => state.general.showHelpModal);
    const dispatch = useDispatch();

    useEffect(() => {
        dispatch(actions.citaAgenda.preloadRequested());
    }, [dispatch]);

    return (
        <div className="flex h-screen w-screen overflow-hidden">
            <Sidebar
                items={menus}
                onOpenHelp={() => dispatch(actions.general.setShowHelpModal(!showHelpModal))}
            />
            <div className="flex flex-col flex-1 min-w-0 bg-white">
                <div className="flex items-center justify-between bg-base-50 shadow-sm ">
                    <div className="flex-1 min-w-0">
                        <Tabs activeTab={activeTab} children={<TabOptions />} tabs={tabs} />
                    </div>
                </div>
                <div className="flex-1 overflow-y-auto overflow-x-auto">
                    <TabContainer />
                    <div className="pointer-events-none fixed bottom-0 left-0 right-0 z-200 flex justify-center">
                        <Text
                            custom
                            className="text-center text-xs text-base-700 font-medium w-fit rounded-t bg-base-100 px-2 py-0.5 "
                            text={`UNIDAD MÉDICA: ${unidadMedica.descripcion} - ${empresaLogin.nombreComercial} | VERSIÓN DEL SISTEMA: v1.0.0`}
                        />
                    </div>
                </div>
            </div>
            {showHelpModal && (
                <Suspense fallback={<div role="status">Cargando ayuda...</div>}>
                    <HelpModal
                        activePath={activeChild || activeTab}
                        isOpen
                        menus={menus}
                        onClose={() => dispatch(actions.general.setShowHelpModal(false))}
                    />
                </Suspense>
            )}
        </div>
    );
}
