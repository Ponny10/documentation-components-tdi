
import { actions } from 'store/slices';
import { useShortcut } from 'src/utils/hooks/useShorcut';
import type { _Diagnostico } from 'models/administracion/catalogos/diagnostico';
import { useCatalog } from 'src/utils/hooks/catalogos/useCatalogo';
import { GetDiagnosticoColumns } from './diagnosticoColumns';
import BuscadorConFiltros from 'src/shared/catalogos/BuscadorConFiltros';
import { LayaoutCatalogo } from 'src/shared/catalogos/LayoutCatalogo';
import { ModalDiagnostico } from './ModalDiagnostico';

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
    } = useCatalog<_Diagnostico>({
        selector: (state) => state.administracion.catalogos.diagnosticoReducer,
        actions: {
            getSearch: actions.administracion.catalogos.diagnosticoActions.getSearchDiagnostico,
            setCurrentPage: actions.administracion.catalogos.diagnosticoActions.setCurrentPage,
            setPageSize: actions.administracion.catalogos.diagnosticoActions.setPageSize,
        },
        getColumns: GetDiagnosticoColumns,
    });

    useShortcut({
        callback: () => setShowModal(true),
        keys: ['alt', 'n'],
    });
    console.log(columns);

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
                ModalComponent={ModalDiagnostico}
                onItemsPerPageChange={handleItemsPerPageChange}
                onPageChange={handlePageChange}
                orderColumns={orderColumns}
                results={results}
                setCatalogSelect={setCatalogSelect}
                setDeleteFlag={setDeleteFlag}
                setShowModal={setShowModal}
                seUpdatetOrderColumns={
                    actions.administracion.catalogos.diagnosticoActions.setUpdatetOrderColumns
                }
                showModal={showModal}
                updateOrderColumnsVisibility={
                    actions.administracion.catalogos.diagnosticoActions.updateOrderColumnsVisibility
                }
                onRefresh={handleRefresh}
            />
        </div>
    );
};
