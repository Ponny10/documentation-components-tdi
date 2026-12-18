
import { actions } from 'store/slices';
import { GetEstadoCivilColumns } from './estadoCivilColumns';
import { ModalEsatdoCivil } from './ModalEstadoCivil';
import { useShortcut } from 'src/utils/hooks/useShorcut';
import type { _EstadoCivil } from 'models/administracion/catalogos/estadosCivil';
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
    } = useCatalog<_EstadoCivil>({
        selector: (state) => state.administracion.catalogos.estadosCivilReducer,
        actions: {
            getSearch: actions.administracion.catalogos.estadosCivilActions.getSearchEstadoCivil,
            setCurrentPage: actions.administracion.catalogos.estadosCivilActions.setCurrentPage,
            setPageSize: actions.administracion.catalogos.estadosCivilActions.setPageSize,
        },
        getColumns: GetEstadoCivilColumns,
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
                ModalComponent={ModalEsatdoCivil}
                onItemsPerPageChange={handleItemsPerPageChange}
                onPageChange={handlePageChange}
                orderColumns={orderColumns}
                results={results}
                setCatalogSelect={setCatalogSelect}
                setDeleteFlag={setDeleteFlag}
                setShowModal={setShowModal}
                seUpdatetOrderColumns={
                    actions.administracion.catalogos.estadosCivilActions.setUpdatetOrderColumns
                }
                showModal={showModal}
                updateOrderColumnsVisibility={
                    actions.administracion.catalogos.estadosCivilActions
                        .updateOrderColumnsVisibility
                }
                onRefresh={handleRefresh}
            />
        </div>
    );
};
