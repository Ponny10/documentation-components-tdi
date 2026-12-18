
import { actions } from 'store/slices';
import { ModalEscolaridad } from './ModalEscolaridad';
import { useShortcut } from 'src/utils/hooks/useShorcut';
import type { _Escolaridad } from 'models/administracion/catalogos/escolaridades';
import { useCatalog } from 'src/utils/hooks/catalogos/useCatalogo';
import BuscadorConFiltros from 'src/shared/catalogos/BuscadorConFiltros';
import { LayaoutCatalogo } from 'src/shared/catalogos/LayoutCatalogo';
import { _GetEscolaridadColumns } from './escolaridadColumns';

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
    } = useCatalog<_Escolaridad>({
        selector: (state) => state.administracion.catalogos.escolaridadReducer,
        actions: {
            getSearch: actions.administracion.catalogos.escolaridadActions.getSearchEscolaridad,
            setCurrentPage: actions.administracion.catalogos.escolaridadActions.setCurrentPage,
            setPageSize: actions.administracion.catalogos.escolaridadActions.setPageSize,
        },
        getColumns: _GetEscolaridadColumns,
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
                ModalComponent={ModalEscolaridad}
                onItemsPerPageChange={handleItemsPerPageChange}
                onPageChange={handlePageChange}
                orderColumns={orderColumns}
                results={results}
                setCatalogSelect={setCatalogSelect}
                setDeleteFlag={setDeleteFlag}
                setShowModal={setShowModal}
                seUpdatetOrderColumns={
                    actions.administracion.catalogos.escolaridadActions.setUpdatetOrderColumns
                }
                showModal={showModal}
                updateOrderColumnsVisibility={
                    actions.administracion.catalogos.escolaridadActions.updateOrderColumnsVisibility
                }
                onRefresh={handleRefresh}
            />
        </div>
    );
};
