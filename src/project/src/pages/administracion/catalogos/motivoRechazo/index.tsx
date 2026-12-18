import { useSelector } from 'react-redux';

import { actions } from 'store/slices';
import type { RootState } from 'store/index';
import { GetMotivoRechazoColumns } from './MotivoRechazoColumns';
import { LayaoutCatalogo } from 'src/shared/catalogos/LayoutCatalogo';
import { ModalMotivoRechazo } from './ModalMotivoRechazo';
import { useCatalog } from 'src/utils/hooks/catalogos/useCatalogo';
import { useShortcut } from 'src/utils/hooks/useShorcut';
import BuscadorConFiltros from 'src/shared/catalogos/BuscadorConFiltros';
import type { _MotivoRechazo } from 'models/administracion/catalogos/motivoRechazo';
import { useGetCatalogosDependiente } from 'src/utils/hooks/catalogos/useGetCatalogosDependientes';

export default () => {
    const { tipoRechazoCombo } = useSelector(
        (state: RootState) => state.administracion.catalogos.tipoRechazoReducer,
    );

    useGetCatalogosDependiente({
        context: 'MotivosRechazos',
        selector: (state: RootState) => state.administracion.catalogos.motivoRechazoReducer,
        catalogosDependientes: {
            TipoRechazo: tipoRechazoCombo,
        },
        actions: {
            getCatalogDependencies:
                actions.administracion.catalogos.motivoRechazoActions.getCatalogDependencies,
            getCatalogDependenciesValidation:
                actions.administracion.catalogos.motivoRechazoActions
                    .getCatalogDependenciesValidation,
            getCatalogs: actions.administracion.catalogos.motivoRechazoActions.getCatalogs,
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
    } = useCatalog<_MotivoRechazo>({
        actions: {
            getSearch: actions.administracion.catalogos.motivoRechazoActions.getSearchMotivoRechazo,
            setCurrentPage: actions.administracion.catalogos.motivoRechazoActions.setCurrentPage,
            setPageSize: actions.administracion.catalogos.motivoRechazoActions.setPageSize,
        },
        getColumns: GetMotivoRechazoColumns,
        selector: (state: RootState) => state.administracion.catalogos.motivoRechazoReducer,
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
                        placeholder: 'Realizar ,busqueda...',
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
                ModalComponent={ModalMotivoRechazo}
                onItemsPerPageChange={handleItemsPerPageChange}
                onPageChange={handlePageChange}
                orderColumns={orderColumns}
                results={results}
                setCatalogSelect={setCatalogSelect}
                setDeleteFlag={setDeleteFlag}
                setShowModal={setShowModal}
                seUpdatetOrderColumns={
                    actions.administracion.catalogos.motivoRechazoActions.setUpdatetOrderColumns
                }
                showModal={showModal}
                updateOrderColumnsVisibility={
                    actions.administracion.catalogos.motivoRechazoActions
                        .updateOrderColumnsVisibility
                }
                onRefresh={handleRefresh}
            />
        </div>
    );
};
