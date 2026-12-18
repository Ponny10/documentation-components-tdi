import { useSelector } from 'react-redux';

import { actions } from 'store/slices';
import { GetNotificacionColumns } from './NotificacionColumns';
import { LayaoutCatalogo } from 'src/shared/catalogos/LayoutCatalogo';
import { ModalNotificacion } from './ModalNotificacion';
import { useCatalog } from 'src/utils/hooks/catalogos/useCatalogo';
import { useShortcut } from 'src/utils/hooks/useShorcut';
import BuscadorConFiltros from 'src/shared/catalogos/BuscadorConFiltros';
import type { _NotificacionPlantilla } from 'models/general/notificacion';
import { useGetCatalogosDependiente } from 'src/utils/hooks/catalogos/useGetCatalogosDependientes';
import type { RootState } from 'store/index';

export default () => {
    const { turnoCombo } = useSelector(
        (state: RootState) => state.administracion.catalogos.turnoReducer,
    );

    const { unidadMedicaCombo } = useSelector(
        (state: RootState) => state.administracion.catalogos.unidadMedicaReducer,
    );

    useGetCatalogosDependiente({
        context: 'CuentasAccesos',
        selector: (state: RootState) => state.seguridad.cuentaAcceso,
        catalogosDependientes: {
            Turno: turnoCombo,
            UnidadMedica: unidadMedicaCombo,
        },
        actions: {
            getCatalogDependencies: actions.seguridad.cuentaAcceso.getCatalogDependencies,
            getCatalogDependenciesValidation:
                actions.seguridad.cuentaAcceso.getCatalogDependenciesValidation,
            getCatalogs: actions.seguridad.cuentaAcceso.getCatalogs,
        },
    });

    const {
        catalogSelect,
        columns,
        deleteFlag,
        handleItemsPerPageChange,
        handleRefresh,
        handlePageChange,
        info,
        orderColumns,
        results,
        search,
        setCatalogSelect,
        setDeleteFlag,
        setSearch,
        setShowModal,
        showModal,
    } = useCatalog<_NotificacionPlantilla>({
        actions: {
            getSearch: actions.dashboard.notificaciones.getSearchNotificaciones,
            setCurrentPage: actions.dashboard.notificaciones.setCurrentPage,
            setPageSize: actions.dashboard.notificaciones.setPageSize,
        },
        getColumns: GetNotificacionColumns,
        selector: (state) => state.dashboard.notificaciones,
    });

    useShortcut({ callback: () => setShowModal(true), keys: ['alt', 'n'] });

    return (
        <div className="flex flex-col h-full relative bg-white">
            <BuscadorConFiltros
                filtros={[
                    {
                        label: 'Buscar',
                        name: 'searchNotificaciones',
                        onChange: (event) => setSearch(event.target.value),
                        placeholder: 'Buscar notificaciones...',
                        type: 'input',
                        value: search,
                        width: 360,
                    },
                ]}
                onAddClick={() => setShowModal(true)}
            />
            <LayaoutCatalogo
                catalogSelect={catalogSelect}
                columns={columns}
                deleteFlag={deleteFlag}
                info={info}
                ModalComponent={ModalNotificacion}
                onItemsPerPageChange={handleItemsPerPageChange}
                onPageChange={handlePageChange}
                onRefresh={handleRefresh}
                orderColumns={orderColumns}
                results={results}
                setCatalogSelect={setCatalogSelect}
                setDeleteFlag={setDeleteFlag}
                setShowModal={setShowModal}
                seUpdatetOrderColumns={actions.dashboard.notificaciones.setUpdatetOrderColumns}
                showModal={showModal}
                updateOrderColumnsVisibility={
                    actions.dashboard.notificaciones.updateOrderColumnsVisibility
                }
            />
        </div>
    );
};
