import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';

import { actions } from 'store/slices';
import { useCatalog } from 'src/utils/hooks/catalogos/useCatalogo';
import { useShortcut } from 'src/utils/hooks/useShorcut';
import BuscadorConFiltros from 'src/shared/catalogos/BuscadorConFiltros';
import { LayaoutCatalogo } from 'src/shared/catalogos/LayoutCatalogo';
import { ModalTanque } from './ModalTanque';
import { GetTanqueColumns } from './tanqueColumns';
import type { _Tanque } from 'models/administracion/catalogos/tanques';
import type { RootState } from 'store/index';

export default () => {
    const dispatch = useDispatch();
    const selectedTanque = useSelector(
        (state: RootState) => state.administracion.catalogos.tanquesReducer.selectedTanque,
    );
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
    } = useCatalog<_Tanque>({
        selector: (state) => state.administracion.catalogos.tanquesReducer,
        actions: {
            getSearch: actions.administracion.catalogos.tanquesActions.getSearchTanque,
            setCurrentPage: actions.administracion.catalogos.tanquesActions.setCurrentPage,
            setPageSize: actions.administracion.catalogos.tanquesActions.setPageSize,
        },
        getColumns: GetTanqueColumns,
    });

    useShortcut({
        callback: () => setShowModal(true),
        keys: ['alt', 'n'],
    });

    useEffect(() => {
        if (!selectedTanque) return;

        setCatalogSelect(selectedTanque);
        setShowModal(true);
        dispatch(actions.administracion.catalogos.tanquesActions.setTanqueById(null));
    }, [dispatch, selectedTanque, setCatalogSelect, setShowModal]);

    return (
        <div className="flex flex-col h-full relative bg-white">
            <BuscadorConFiltros
                filtros={[
                    {
                        label: 'Buscar',
                        name: 'search',
                        onChange: (event) => setSearch(event.target.value),
                        placeholder: 'Realizar búsqueda...',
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
                ModalComponent={ModalTanque}
                onItemsPerPageChange={handleItemsPerPageChange}
                onPageChange={handlePageChange}
                orderColumns={orderColumns}
                results={results}
                setCatalogSelect={setCatalogSelect}
                setDeleteFlag={setDeleteFlag}
                setShowModal={setShowModal}
                seUpdatetOrderColumns={
                    actions.administracion.catalogos.tanquesActions.setUpdatetOrderColumns
                }
                showModal={showModal}
                updateOrderColumnsVisibility={
                    actions.administracion.catalogos.tanquesActions.updateOrderColumnsVisibility
                }
                onRefresh={handleRefresh}
            />
        </div>
    );
};
