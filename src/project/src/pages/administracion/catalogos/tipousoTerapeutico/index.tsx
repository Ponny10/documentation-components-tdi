
import { actions } from 'store/slices';
import { GetTipoUsoTerapeuticoColumns } from './TipoUsoTerapeuticoColumns';
import { ModalTipoUsoTerapeutico } from './ModalTipoUsoTerapeutico';
import { useShortcut } from 'src/utils/hooks/useShorcut';
import type { _TipoUsoTerapeutico } from 'models/administracion/catalogos/tipousoterapeutico';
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
    } = useCatalog<_TipoUsoTerapeutico>({
        actions: {
            getSearch:
                actions.administracion.catalogos.tipoUsoTerapeuticoActions
                    .getSearchTipoUsoTerapeutico,
            setCurrentPage:
                actions.administracion.catalogos.tipoUsoTerapeuticoActions.setCurrentPage,
            setPageSize: actions.administracion.catalogos.tipoUsoTerapeuticoActions.setPageSize,
        },
        getColumns: GetTipoUsoTerapeuticoColumns,
        selector: (state) => state.administracion.catalogos.tipoUsoTerapeuticoReducer,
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
                ModalComponent={ModalTipoUsoTerapeutico}
                onItemsPerPageChange={handleItemsPerPageChange}
                onPageChange={handlePageChange}
                orderColumns={orderColumns}
                results={results}
                setCatalogSelect={setCatalogSelect}
                setDeleteFlag={setDeleteFlag}
                setShowModal={setShowModal}
                seUpdatetOrderColumns={
                    actions.administracion.catalogos.tipoUsoTerapeuticoActions
                        .setUpdatetOrderColumns
                }
                showModal={showModal}
                updateOrderColumnsVisibility={
                    actions.administracion.catalogos.tipoUsoTerapeuticoActions
                        .updateOrderColumnsVisibility
                }
                onRefresh={handleRefresh}
            />
        </div>
    );
};
