
import { actions } from 'store/slices';
import type { _ControlMascara } from 'models/administracion/catalogos/controlMascara';
import { useCatalog } from 'src/utils/hooks/catalogos/useCatalogo';
import { GetControlMascaraColumns } from './ControlMascaraColumns';
import { useShortcut } from 'src/utils/hooks/useShorcut';
import BuscadorConFiltros from 'src/shared/catalogos/BuscadorConFiltros';
import { LayaoutCatalogo } from 'src/shared/catalogos/LayoutCatalogo';
import { ModalControlMascara } from './ModalControlMascara';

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
    } = useCatalog<_ControlMascara>({
        selector: (state) => state.administracion.catalogos.controlMascaraReducer,
        actions: {
            getSearch:
                actions.administracion.catalogos.controlMascaraActions.getSearchControlMascara,
            setCurrentPage: actions.administracion.catalogos.controlMascaraActions.setCurrentPage,
            setPageSize: actions.administracion.catalogos.controlMascaraActions.setPageSize,
        },
        getColumns: GetControlMascaraColumns,
    });
    console.log('COLUMNS:', columns);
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
                ModalComponent={ModalControlMascara}
                onItemsPerPageChange={handleItemsPerPageChange}
                onPageChange={handlePageChange}
                orderColumns={orderColumns}
                results={results}
                setCatalogSelect={setCatalogSelect}
                setDeleteFlag={setDeleteFlag}
                setShowModal={setShowModal}
                seUpdatetOrderColumns={
                    actions.administracion.catalogos.controlMascaraActions.setUpdatetOrderColumns
                }
                showModal={showModal}
                updateOrderColumnsVisibility={
                    actions.administracion.catalogos.controlMascaraActions
                        .updateOrderColumnsVisibility
                }
                onRefresh={handleRefresh}
            />
        </div>
    );
};
