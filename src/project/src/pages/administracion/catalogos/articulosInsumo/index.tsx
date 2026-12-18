
import { actions } from 'store/slices';
import { GetArticulosInsumoColumns } from './ArticulosInsumoColumns';
import { LayaoutCatalogo } from 'src/shared/catalogos/LayoutCatalogo';
import { ModalArticulosInsumo } from './ModalArticulosInsumo';
import { useCatalog } from 'src/utils/hooks/catalogos/useCatalogo';
import { useShortcut } from 'src/utils/hooks/useShorcut';
import BuscadorConFiltros from 'src/shared/catalogos/BuscadorConFiltros';
import type { _ArticulosInsumo } from 'models/administracion/catalogos/articulosInsumo';

export const ArticulosInsumo = () => {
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
    } = useCatalog<_ArticulosInsumo>({
        selector: (state) => state.administracion.catalogos.articulosInsumoReducer,
        actions: {
            getSearch:
                actions.administracion.catalogos.articulosInsumoActions.getSearchArticulosInsumo,
            setCurrentPage: actions.administracion.catalogos.articulosInsumoActions.setCurrentPage,
            setPageSize: actions.administracion.catalogos.articulosInsumoActions.setPageSize,
        },
        getColumns: GetArticulosInsumoColumns,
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
                ModalComponent={ModalArticulosInsumo}
                setCatalogSelect={setCatalogSelect}
                setDeleteFlag={setDeleteFlag}
                setShowModal={setShowModal}
                seUpdatetOrderColumns={
                    actions.administracion.catalogos.articulosInsumoActions.setUpdatetOrderColumns
                }
                showModal={showModal}
                updateOrderColumnsVisibility={
                    actions.administracion.catalogos.articulosInsumoActions
                        .updateOrderColumnsVisibility
                }
                onRefresh={handleRefresh}
            />
        </div>
    );
};
