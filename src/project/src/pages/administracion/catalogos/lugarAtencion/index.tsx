
import { actions } from 'store/slices';
import { useShortcut } from 'src/utils/hooks/useShorcut';
import type { _LugarAtencion } from 'models/administracion/catalogos/lugarAtencion';
import { useCatalog } from 'src/utils/hooks/catalogos/useCatalogo';
import { GetLugarAtencionColumns } from './LugarAtencionColumns';
import BuscadorConFiltros from 'src/shared/catalogos/BuscadorConFiltros';
import { LayaoutCatalogo } from 'src/shared/catalogos/LayoutCatalogo';
import { ModalLugarAtencion } from './ModalLugarAtencion';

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
    } = useCatalog<_LugarAtencion>({
        selector: (state) => state.administracion.catalogos.lugarAtencionReducer,
        actions: {
            getSearch: actions.administracion.catalogos.lugarAtencionActions.getSearchLugarAtencion,
            setCurrentPage: actions.administracion.catalogos.lugarAtencionActions.setCurrentPage,
            setPageSize: actions.administracion.catalogos.lugarAtencionActions.setPageSize,
        },
        getColumns: GetLugarAtencionColumns,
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
                ModalComponent={ModalLugarAtencion}
                onItemsPerPageChange={handleItemsPerPageChange}
                onPageChange={handlePageChange}
                orderColumns={orderColumns}
                results={results}
                setCatalogSelect={setCatalogSelect}
                setDeleteFlag={setDeleteFlag}
                setShowModal={setShowModal}
                seUpdatetOrderColumns={
                    actions.administracion.catalogos.lugarAtencionActions.setUpdatetOrderColumns
                }
                showModal={showModal}
                updateOrderColumnsVisibility={
                    actions.administracion.catalogos.lugarAtencionActions
                        .updateOrderColumnsVisibility
                }
                onRefresh={handleRefresh}
            />
        </div>
    );
};
