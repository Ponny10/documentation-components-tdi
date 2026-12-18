import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';

import { actions } from 'store/slices';
import { GetRackColumns } from './rackColumns';
import { LayaoutCatalogo } from 'src/shared/catalogos/LayoutCatalogo';
import { ModalRack } from './ModalRack';
import { useCatalog } from 'src/utils/hooks/catalogos/useCatalogo';
import { useShortcut } from 'src/utils/hooks/useShorcut';
import BuscadorConFiltros from 'src/shared/catalogos/BuscadorConFiltros';
import type { _Rack } from 'models/administracion/catalogos/racks';
import type { RootState } from 'store/index';
import { useGetCatalogosDependiente } from 'src/utils/hooks/catalogos/useGetCatalogosDependientes';

export default function Racks() {
    const dispatch = useDispatch();
    const { cajonCombo } = useSelector(
        (state: RootState) => state.administracion.catalogos.cajonesReducer,
    );
    const { tanqueCombo } = useSelector(
        (state: RootState) => state.administracion.catalogos.tanquesReducer,
    );
    const selectedRack = useSelector(
        (state: RootState) => state.administracion.catalogos.racksReducer.selectedRack,
    );

    useGetCatalogosDependiente({
        context: 'Racks',
        selector: (state) => state.administracion.catalogos.racksReducer,
        catalogosDependientes: {
            Tanque: tanqueCombo,
            TanquesCajones: cajonCombo,
        },
        actions: {
            getCatalogDependencies:
                actions.administracion.catalogos.racksActions.getCatalogDependencies,
            getCatalogDependenciesValidation:
                actions.administracion.catalogos.racksActions.getCatalogDependenciesValidation,
            getCatalogs: actions.administracion.catalogos.racksActions.getCatalogs,
        },
    });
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
    } = useCatalog<_Rack>({
        selector: (state) => state.administracion.catalogos.racksReducer,
        actions: {
            getSearch: actions.administracion.catalogos.racksActions.getSearchRack,
            setCurrentPage: actions.administracion.catalogos.racksActions.setCurrentPage,
            setPageSize: actions.administracion.catalogos.racksActions.setPageSize,
        },
        getColumns: GetRackColumns,
    });

    useShortcut({
        callback: () => setShowModal(true),
        keys: ['alt', 'n'],
    });

    useEffect(() => {
        if (!selectedRack) return;

        setCatalogSelect(selectedRack);
        setShowModal(true);
        dispatch(actions.administracion.catalogos.racksActions.setRackById(null));
    }, [dispatch, selectedRack, setCatalogSelect, setShowModal]);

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
                ModalComponent={ModalRack}
                onItemsPerPageChange={handleItemsPerPageChange}
                onPageChange={handlePageChange}
                orderColumns={orderColumns}
                results={results}
                setCatalogSelect={setCatalogSelect}
                setDeleteFlag={setDeleteFlag}
                setShowModal={setShowModal}
                seUpdatetOrderColumns={
                    actions.administracion.catalogos.racksActions.setUpdatetOrderColumns
                }
                showModal={showModal}
                updateOrderColumnsVisibility={
                    actions.administracion.catalogos.racksActions.updateOrderColumnsVisibility
                }
                onRefresh={handleRefresh}
            />
        </div>
    );
}
