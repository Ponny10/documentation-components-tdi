
import { actions } from 'store/slices';
import { GetGrupoRHColumns } from './GrupoRHColumns';
import { ModalGrupoRH } from './ModalGrupoRH';
import { useShortcut } from 'src/utils/hooks/useShorcut';
import type { _GrupoRH } from 'models/administracion/catalogos/grupoRH';
import { useCatalog } from 'src/utils/hooks/catalogos/useCatalogo';
import BuscadorConFiltros from 'src/shared/catalogos/BuscadorConFiltros';
import { LayaoutCatalogo } from 'src/shared/catalogos/LayoutCatalogo';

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
    } = useCatalog<_GrupoRH>({
        selector: (state) => state.administracion.catalogos.grupoRHReducer,
        actions: {
            getSearch: actions.administracion.catalogos.grupoRHActions.getSearchGrupoRH,
            setCurrentPage: actions.administracion.catalogos.grupoRHActions.setCurrentPage,
            setPageSize: actions.administracion.catalogos.grupoRHActions.setPageSize,
        },
        getColumns: GetGrupoRHColumns,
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
                ModalComponent={ModalGrupoRH}
                onItemsPerPageChange={handleItemsPerPageChange}
                onPageChange={handlePageChange}
                orderColumns={orderColumns}
                results={results}
                setCatalogSelect={setCatalogSelect}
                setDeleteFlag={setDeleteFlag}
                setShowModal={setShowModal}
                seUpdatetOrderColumns={
                    actions.administracion.catalogos.grupoRHActions.setUpdatetOrderColumns
                }
                showModal={showModal}
                updateOrderColumnsVisibility={
                    actions.administracion.catalogos.grupoRHActions.updateOrderColumnsVisibility
                }
                onRefresh={handleRefresh}
            />
        </div>
    );
};
