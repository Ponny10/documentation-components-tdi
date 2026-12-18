
import { actions } from 'store/slices';
import { useShortcut } from 'src/utils/hooks/useShorcut';
import { GetGrupoSanguineoColumns } from './GrupoSanguineoColumns';
import type { _GrupoSanguineo } from 'models/administracion/catalogos/grupoSanguineo';
import { ModalGrupoSanguineo } from './ModalGrupoSanguineo';
import BuscadorConFiltros from 'src/shared/catalogos/BuscadorConFiltros';
import { LayaoutCatalogo } from 'src/shared/catalogos/LayoutCatalogo';
import { useCatalog } from 'src/utils/hooks/catalogos/useCatalogo';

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
    } = useCatalog<_GrupoSanguineo>({
        selector: (state) => state.administracion.catalogos.grupoSanguineoReducer,
        actions: {
            getSearch:
                actions.administracion.catalogos.grupoSanguineoActions.getSearchGrupoSanguineo,
            setCurrentPage: actions.administracion.catalogos.grupoSanguineoActions.setCurrentPage,
            setPageSize: actions.administracion.catalogos.grupoSanguineoActions.setPageSize,
        },
        getColumns: GetGrupoSanguineoColumns,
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
                ModalComponent={ModalGrupoSanguineo}
                onItemsPerPageChange={handleItemsPerPageChange}
                onPageChange={handlePageChange}
                orderColumns={orderColumns}
                results={results}
                setCatalogSelect={setCatalogSelect}
                setDeleteFlag={setDeleteFlag}
                setShowModal={setShowModal}
                seUpdatetOrderColumns={
                    actions.administracion.catalogos.grupoSanguineoActions.setUpdatetOrderColumns
                }
                showModal={showModal}
                updateOrderColumnsVisibility={
                    actions.administracion.catalogos.grupoSanguineoActions
                        .updateOrderColumnsVisibility
                }
                onRefresh={handleRefresh}
            />
        </div>
    );
};
