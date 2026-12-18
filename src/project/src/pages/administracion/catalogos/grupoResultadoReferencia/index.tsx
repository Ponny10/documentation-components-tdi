
import { actions } from 'store/slices';
import { GetGrupoResultadoReferenciasColumns } from './grupoResultadoReferenciaColumns';
import { LayaoutCatalogo } from 'src/shared/catalogos/LayoutCatalogo';
import { ModalGrupoResultadoReferencia } from './ModalGrupoResultadoReferencias';
import { useCatalog } from 'src/utils/hooks/catalogos/useCatalogo';
import { useShortcut } from 'src/utils/hooks/useShorcut';
import BuscadorConFiltros from 'src/shared/catalogos/BuscadorConFiltros';
import type { _GrupoResultadoReferencia } from 'models/administracion/catalogos/grupoResultadoReferencias';

export default () => {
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
    } = useCatalog<_GrupoResultadoReferencia>({
        selector: (state) => state.administracion.catalogos.grupoResultadoReferanciasReducer,
        actions: {
            getSearch:
                actions.administracion.catalogos.grupoResultadoReferenciasActions
                    .getSearchGrupoResultadoReferencias,
            setCurrentPage:
                actions.administracion.catalogos.grupoResultadoReferenciasActions.setCurrentPage,
            setPageSize:
                actions.administracion.catalogos.grupoResultadoReferenciasActions.setPageSize,
        },
        getColumns: GetGrupoResultadoReferenciasColumns,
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
                ModalComponent={ModalGrupoResultadoReferencia}
                onItemsPerPageChange={handleItemsPerPageChange}
                onPageChange={handlePageChange}
                orderColumns={orderColumns}
                results={results}
                setCatalogSelect={setCatalogSelect}
                setDeleteFlag={setDeleteFlag}
                setShowModal={setShowModal}
                seUpdatetOrderColumns={
                    actions.administracion.catalogos.grupoResultadoReferenciasActions
                        .setUpdatetOrderColumns
                }
                showModal={showModal}
                updateOrderColumnsVisibility={
                    actions.administracion.catalogos.grupoResultadoReferenciasActions
                        .updateOrderColumnsVisibility
                }
                onRefresh={handleRefresh}
            />
        </div>
    );
};
