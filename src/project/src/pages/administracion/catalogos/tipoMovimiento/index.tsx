
import { actions } from 'store/slices';
import { GetTipoMovimientoColumns } from './TipoMovimientoColumns';
import { LayaoutCatalogo } from 'src/shared/catalogos/LayoutCatalogo';
import { ModalTipoMovimiento } from './ModalTipoMovimiento';
import { useCatalog } from 'src/utils/hooks/catalogos/useCatalogo';
import { useShortcut } from 'src/utils/hooks/useShorcut';
import BuscadorConFiltros from 'src/shared/catalogos/BuscadorConFiltros';
import type { _TipoMovimiento } from 'models/administracion/catalogos/tipoMovimiento';

export const TipoMovimiento = () => {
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
    } = useCatalog<_TipoMovimiento>({
        selector: (state) => state.administracion.catalogos.tipoMovimientoReducer,
        actions: {
            getSearch:
                actions.administracion.catalogos.tipoMovimientoActions.getSearchTipoMovimiento,
            setCurrentPage: actions.administracion.catalogos.tipoMovimientoActions.setCurrentPage,
            setPageSize: actions.administracion.catalogos.tipoMovimientoActions.setPageSize,
        },
        getColumns: GetTipoMovimientoColumns,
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
                ]}
                onAddClick={() => setShowModal(true)}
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
                ModalComponent={ModalTipoMovimiento}
                setCatalogSelect={setCatalogSelect}
                setDeleteFlag={setDeleteFlag}
                setShowModal={setShowModal}
                seUpdatetOrderColumns={
                    actions.administracion.catalogos.tipoMovimientoActions.setUpdatetOrderColumns
                }
                showModal={showModal}
                updateOrderColumnsVisibility={
                    actions.administracion.catalogos.tipoMovimientoActions
                        .updateOrderColumnsVisibility
                }
                onRefresh={handleRefresh}
            />
        </div>
    );
};
