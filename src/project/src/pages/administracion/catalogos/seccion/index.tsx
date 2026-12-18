
import { actions } from 'store/slices';
import type { RootState } from 'store/index';
import { GetSeccionColumns } from './SeccionColumns';
import { ModalSeccion } from './ModalSeccion';
import { useShortcut } from 'src/utils/hooks/useShorcut';
import type { _Seccion } from 'models/administracion/catalogos/seccion';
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
    } = useCatalog<_Seccion>({
        actions: {
            getSearch: actions.administracion.catalogos.seccionActions.getSearchSecciones,
            setCurrentPage: actions.administracion.catalogos.seccionActions.setCurrentPage,
            setPageSize: actions.administracion.catalogos.seccionActions.setPageSize,
        },
        getColumns: GetSeccionColumns,
        selector: (state: RootState) => state.administracion.catalogos.seccionReducer,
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
                        name: 'searchSeccion',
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
                columns={columns}
                ModalComponent={ModalSeccion}
                deleteFlag={deleteFlag}
                info={info}
                onItemsPerPageChange={handleItemsPerPageChange}
                onPageChange={handlePageChange}
                onRefresh={handleRefresh}
                orderColumns={orderColumns}
                results={results}
                seUpdatetOrderColumns={
                    actions.administracion.catalogos.seccionActions.setUpdatetOrderColumns
                }
                setCatalogSelect={setCatalogSelect}
                setDeleteFlag={setDeleteFlag}
                setShowModal={setShowModal}
                showModal={showModal}
                updateOrderColumnsVisibility={
                    actions.administracion.catalogos.seccionActions.updateOrderColumnsVisibility
                }
                catalogSelect={catalogSelect}
            />
        </div>
    );
};
