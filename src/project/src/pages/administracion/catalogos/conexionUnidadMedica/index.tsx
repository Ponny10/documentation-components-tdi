import { useSelector } from 'react-redux';

import { actions } from 'store/slices';
import { GetConexionUnidadMedicaColumns } from './ConexionUnidadMedicaColumns';
import { ModalConexionUnidadMedica } from './ModalConexionUnidadMedica';
import { useShortcut } from 'src/utils/hooks/useShorcut';
import type { _ConexionUnidadMedica } from 'models/administracion/catalogos/conexionUnidadMedica';
import { useCatalog } from 'src/utils/hooks/catalogos/useCatalogo';
import BuscadorConFiltros from 'src/shared/catalogos/BuscadorConFiltros';
import { LayaoutCatalogo } from 'src/shared/catalogos/LayoutCatalogo';
import type { RootState } from 'store/index';
import { useGetCatalogosDependiente } from 'src/utils/hooks/catalogos/useGetCatalogosDependientes';

export default () => {
    const { unidadMedicaCombo } = useSelector(
        (state: RootState) => state.administracion.catalogos.unidadMedicaReducer,
    );

    useGetCatalogosDependiente({
        context: 'ConexionesUnidadesMedicas',
        selector: (state: RootState) => state.administracion.catalogos.conexionUnidadMedicaReducer,
        catalogosDependientes: {
            UnidadMedica: unidadMedicaCombo,
        },
        actions: {
            getCatalogDependencies:
                actions.administracion.catalogos.conexionUnidadMedicaActions.getCatalogDependencies,
            getCatalogDependenciesValidation:
                actions.administracion.catalogos.conexionUnidadMedicaActions
                    .getCatalogDependenciesValidation,
            getCatalogs: actions.administracion.catalogos.conexionUnidadMedicaActions.getCatalogs,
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
    } = useCatalog<_ConexionUnidadMedica>({
        selector: (state: RootState) => state.administracion.catalogos.conexionUnidadMedicaReducer,
        actions: {
            getSearch:
                actions.administracion.catalogos.conexionUnidadMedicaActions
                    .getSearchConexionUnidadMedica,
            setCurrentPage:
                actions.administracion.catalogos.conexionUnidadMedicaActions.setCurrentPage,
            setPageSize: actions.administracion.catalogos.conexionUnidadMedicaActions.setPageSize,
        },
        getColumns: GetConexionUnidadMedicaColumns,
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
                ModalComponent={ModalConexionUnidadMedica}
                onItemsPerPageChange={handleItemsPerPageChange}
                onPageChange={handlePageChange}
                orderColumns={orderColumns}
                results={results}
                setCatalogSelect={setCatalogSelect}
                setDeleteFlag={setDeleteFlag}
                setShowModal={setShowModal}
                seUpdatetOrderColumns={
                    actions.administracion.catalogos.conexionUnidadMedicaActions
                        .setUpdatetOrderColumns
                }
                showModal={showModal}
                updateOrderColumnsVisibility={
                    actions.administracion.catalogos.conexionUnidadMedicaActions
                        .updateOrderColumnsVisibility
                }
                onRefresh={handleRefresh}
            />
        </div>
    );
};
