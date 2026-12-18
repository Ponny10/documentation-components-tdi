import { useState } from 'react';

import { useSelector } from 'react-redux';

import { actions } from 'store/slices';
import { GetCuentaAccesoColumns } from './CuentaAccesoColumns';
import { LayaoutCatalogo } from 'src/shared/catalogos/LayoutCatalogo';
import { ModalCuentaAcceso } from './ModalCuentaAcceso';
import { useCatalog } from 'src/utils/hooks/catalogos/useCatalogo';
import { useGetCatalogosDependiente } from 'src/utils/hooks/catalogos/useGetCatalogosDependientes';
import { useShortcut } from 'src/utils/hooks/useShorcut';
import BuscadorConFiltros from 'src/shared/catalogos/BuscadorConFiltros';
import type { _CuentaAcceso } from 'models/seguridad/cuentaAcceso';
import type { RootState } from 'store/index';

export const CuentaAcceso = () => {
    const [activo, setActivo] = useState<boolean | undefined>(undefined);

    const { turnoCombo } = useSelector(
        (state: RootState) => state.administracion.catalogos.turnoReducer,
    );

    const { unidadMedicaCombo } = useSelector(
        (state: RootState) => state.administracion.catalogos.unidadMedicaReducer,
    );

    const handleClearFilters = () => {
        setSearch('');
        setActivo(undefined);
    };

    // const { perfilCombo } = useSelector((state: RootState) => state.dashboard.perfil);

    useGetCatalogosDependiente({
        context: 'CuentasAccesos',
        selector: (state: RootState) => state.seguridad.cuentaAcceso,
        catalogosDependientes: {
            Turno: turnoCombo,
            // Perfil: perfilCombo,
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
    } = useCatalog<_CuentaAcceso>({
        selector: (state) => state.seguridad.cuentaAcceso,
        actions: {
            getSearch: actions.seguridad.cuentaAcceso.getSearchCuentaAcceso,
            setCurrentPage: actions.seguridad.cuentaAcceso.setCurrentPage,
            setPageSize: actions.seguridad.cuentaAcceso.setPageSize,
        },
        getColumns: GetCuentaAccesoColumns,
        extraParams: {
            activo: activo,
        },
    });

    useShortcut({
        callback: () => setShowModal(true),
        keys: ['alt', 'n'],
    });

    return (
        <div className="flex flex-col h-full relative bg-white">
            <BuscadorConFiltros
                filtros={[
                    {
                        label: 'Buscar',
                        name: 'search',
                        onChange: (e) => setSearch(e.target.value),
                        placeholder: 'Realizar busqueda...',
                        value: search,
                        width: 360,
                        type: 'input',
                    },
                    {
                        label: 'Activo',
                        name: 'activo',
                        onChange: (checked) => setActivo(checked),
                        type: 'boolean',
                        checked: activo,
                    },
                ]}
                onAddClick={() => setShowModal(true)}
                onClearClick={handleClearFilters}
            />
            <LayaoutCatalogo
                columns={columns}
                info={info}
                results={results}
                deleteFlag={deleteFlag}
                catalogSelect={catalogSelect}
                onPageChange={handlePageChange}
                onItemsPerPageChange={handleItemsPerPageChange}
                orderColumns={orderColumns}
                ModalComponent={ModalCuentaAcceso}
                setCatalogSelect={setCatalogSelect}
                setDeleteFlag={setDeleteFlag}
                setShowModal={setShowModal}
                seUpdatetOrderColumns={actions.seguridad.cuentaAcceso.setUpdatetOrderColumns}
                showModal={showModal}
                updateOrderColumnsVisibility={
                    actions.seguridad.cuentaAcceso.updateOrderColumnsVisibility
                }
                onRefresh={handleRefresh}
            />
        </div>
    );
};
