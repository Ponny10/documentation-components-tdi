
import { actions } from 'store/slices';
import { GetConfiguracionColumns } from './ConfiguracionColumns';
import { LayaoutCatalogo } from 'src/shared/catalogos/LayoutCatalogo';
import { ModalConfiguracion } from './ModalConfiguracion';
import { useCatalog } from 'src/utils/hooks/catalogos/useCatalogo';
import BuscadorConFiltros from 'src/shared/catalogos/BuscadorConFiltros';
import type { _Configuracion } from 'models/administracion/catalogos/configuracion';

export const Configuracion = () => {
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
    } = useCatalog<_Configuracion>({
        selector: (state) => state.administracion.catalogos.configuracionReducer,
        actions: {
            getSearch: actions.administracion.catalogos.configuracionActions.getSearchConfiguracion,
            setCurrentPage: actions.administracion.catalogos.configuracionActions.setCurrentPage,
            setPageSize: actions.administracion.catalogos.configuracionActions.setPageSize,
        },
        getColumns: GetConfiguracionColumns,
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
                ModalComponent={ModalConfiguracion}
                setCatalogSelect={setCatalogSelect}
                setDeleteFlag={setDeleteFlag}
                setShowModal={setShowModal}
                seUpdatetOrderColumns={
                    actions.administracion.catalogos.configuracionActions.setUpdatetOrderColumns
                }
                showModal={showModal}
                updateOrderColumnsVisibility={
                    actions.administracion.catalogos.configuracionActions
                        .updateOrderColumnsVisibility
                }
                onRefresh={handleRefresh}
            />
        </div>
    );
};
