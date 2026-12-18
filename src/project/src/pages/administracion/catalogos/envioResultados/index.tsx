
import { actions } from 'store/slices';
import type { RootState } from 'store/index';
import { useShortcut } from 'src/utils/hooks/useShorcut';
import type { _EnvioResultados } from 'models/administracion/catalogos/envioResultados';
import { useCatalog } from 'src/utils/hooks/catalogos/useCatalogo';
import { GetEnvioResultadosColumns } from './EnvioResultadosColumns';
import BuscadorConFiltros from 'src/shared/catalogos/BuscadorConFiltros';
import { LayaoutCatalogo } from 'src/shared/catalogos/LayoutCatalogo';
import { ModalEnvioResultados } from './ModalEnvioResultados';
import { createSelector } from '@reduxjs/toolkit';

const selectEnvioResultados = createSelector(
    (state: RootState) => state.administracion.catalogos.envioResultadosReducer.responseEnvios,
    (state: RootState) => state.administracion.catalogos.envioResultadosReducer.orderColumns,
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
    } = useCatalog<_EnvioResultados>({
        actions: {
            getSearch:
                actions.administracion.catalogos.envioResultadosActions.getSearchEnvioResultados,
            setCurrentPage: actions.administracion.catalogos.envioResultadosActions.setCurrentPage,
            setPageSize: actions.administracion.catalogos.envioResultadosActions.setPageSize,
        },
        getColumns: GetEnvioResultadosColumns,
        selector: selectEnvioResultados,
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
                ModalComponent={ModalEnvioResultados}
                onItemsPerPageChange={handleItemsPerPageChange}
                onPageChange={handlePageChange}
                orderColumns={orderColumns}
                results={results}
                setCatalogSelect={setCatalogSelect}
                setDeleteFlag={setDeleteFlag}
                setSendModalFlag={setSendModalFlag}
                setShowModal={setShowModal}
                seUpdatetOrderColumns={
                    actions.administracion.catalogos.envioResultadosActions.setUpdatetOrderColumns
                }
                showModal={showModal}
                updateOrderColumnsVisibility={
                    actions.administracion.catalogos.envioResultadosActions
                        .updateOrderColumnsVisibility
                }
                onRefresh={handleRefresh}
            />
        </div>
    );
};
