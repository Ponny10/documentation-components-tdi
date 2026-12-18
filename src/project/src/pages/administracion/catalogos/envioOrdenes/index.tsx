
import { actions } from 'store/slices';
import type { RootState } from 'store/index';
import { useShortcut } from 'src/utils/hooks/useShorcut';
import type { _EnvioOrdenes } from 'models/administracion/catalogos/envioOrdenes';
import { useCatalog } from 'src/utils/hooks/catalogos/useCatalogo';
import { GetEnvioOrdenesColumns } from './EnvioOrdenesColumns';
import BuscadorConFiltros from 'src/shared/catalogos/BuscadorConFiltros';
import { LayaoutCatalogo } from 'src/shared/catalogos/LayoutCatalogo';
import { ModalEnvioOrdenes } from './ModalEnvioOrdenes';
import { createSelector } from '@reduxjs/toolkit';
import ModalImprimirEtiquetas from './ModalImprimirEtiquetas';

const selectEnvioOrdenes = createSelector(
    (state: RootState) => state.administracion.catalogos.envioOrdenesReducer.responseEnvios,
    (state: RootState) => state.administracion.catalogos.envioOrdenesReducer.orderColumns,
    (responseEnvios, orderColumns) => ({ response: responseEnvios, orderColumns }),
);

export default () => {
    const {
        catalogSelect,
        columns,
        deleteFlag,
        sendModalFlag,
        handleItemsPerPageChange,
        handleRefresh,
        handlePageChange,
        info,
        orderColumns,
        results,
        search,
        setCatalogSelect,
        setDeleteFlag,
        setSendModalFlag,
        setSearch,
        setShowModal,
        showModal,
    } = useCatalog<_EnvioOrdenes>({
        actions: {
            getSearch: actions.administracion.catalogos.envioOrdenesActions.getSearchEnvioOrdenes,
            setCurrentPage: actions.administracion.catalogos.envioOrdenesActions.setCurrentPage,
            setPageSize: actions.administracion.catalogos.envioOrdenesActions.setPageSize,
        },
        getColumns: GetEnvioOrdenesColumns,
        selector: selectEnvioOrdenes,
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
                onAddClick={() => {
                    setShowModal(true);
                    setSendModalFlag(true);
                }}
            />
            <LayaoutCatalogo
                catalogSelect={catalogSelect}
                columns={columns}
                deleteFlag={deleteFlag}
                sendModalFlag={sendModalFlag}
                info={info}
                ModalComponent={ModalEnvioOrdenes}
                onItemsPerPageChange={handleItemsPerPageChange}
                onPageChange={handlePageChange}
                orderColumns={orderColumns}
                results={results}
                setCatalogSelect={setCatalogSelect}
                setDeleteFlag={setDeleteFlag}
                setSendModalFlag={setSendModalFlag}
                setShowModal={setShowModal}
                seUpdatetOrderColumns={
                    actions.administracion.catalogos.envioOrdenesActions.setUpdatetOrderColumns
                }
                showModal={showModal}
                updateOrderColumnsVisibility={
                    actions.administracion.catalogos.envioOrdenesActions
                        .updateOrderColumnsVisibility
                }
                onRefresh={handleRefresh}
            />
            <ModalImprimirEtiquetas />
        </div>
    );
};
