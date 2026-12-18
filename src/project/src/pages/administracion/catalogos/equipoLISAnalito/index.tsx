import { useSelector } from 'react-redux';

import { actions } from 'store/slices';
import type { RootState } from 'store/index';
import { GetEquipoLISAnalitoColumns } from './equipoLISAnalitoColumns';
import { LayaoutCatalogo } from 'src/shared/catalogos/LayoutCatalogo';
import { ModalEquipoLISAnalito } from './ModalEquipoLISAnalito';
import { useCatalog } from 'src/utils/hooks/catalogos/useCatalogo';
import { useShortcut } from 'src/utils/hooks/useShorcut';
import BuscadorConFiltros from 'src/shared/catalogos/BuscadorConFiltros';
import type { _EquipoLISAnalito } from 'models/administracion/catalogos/equipoLISAnalito';
import { useGetCatalogosDependiente } from 'src/utils/hooks/catalogos/useGetCatalogosDependientes';

export const EquipoParametro = () => {
    const { equipoLISCombo } = useSelector(
        (state: RootState) => state.administracion.catalogos.equipoReducer,
    );
    const { analitoCombo } = useSelector(
        (state: RootState) => state.administracion.catalogos.analitoReducer,
    );

    useGetCatalogosDependiente({
        context: 'EquiposLISAnalitos',
        selector: (state: RootState) => state.administracion.catalogos.equipoParametroReducer,
        catalogosDependientes: {
            EquipoLIS: equipoLISCombo,
            Analito: analitoCombo,
        },
        actions: {
            getCatalogDependencies:
                actions.administracion.catalogos.equipoLISAnalitoActions.getCatalogDependencies,
            getCatalogDependenciesValidation:
                actions.administracion.catalogos.equipoLISAnalitoActions
                    .getCatalogDependenciesValidation,
            getCatalogs: actions.administracion.catalogos.equipoLISAnalitoActions.getCatalogs,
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
    } = useCatalog<_EquipoLISAnalito>({
        selector: (state) => state.administracion.catalogos.equipoParametroReducer,
        actions: {
            getSearch:
                actions.administracion.catalogos.equipoLISAnalitoActions.getSearchEquipoLISAnalito,
            setCurrentPage: actions.administracion.catalogos.equipoLISAnalitoActions.setCurrentPage,
            setPageSize: actions.administracion.catalogos.equipoLISAnalitoActions.setPageSize,
        },
        getColumns: GetEquipoLISAnalitoColumns,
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
                ModalComponent={ModalEquipoLISAnalito}
                onItemsPerPageChange={handleItemsPerPageChange}
                onPageChange={handlePageChange}
                orderColumns={orderColumns}
                results={results}
                setCatalogSelect={setCatalogSelect}
                setDeleteFlag={setDeleteFlag}
                setShowModal={setShowModal}
                seUpdatetOrderColumns={
                    actions.administracion.catalogos.equipoLISAnalitoActions.setUpdatetOrderColumns
                }
                showModal={showModal}
                updateOrderColumnsVisibility={
                    actions.administracion.catalogos.equipoLISAnalitoActions
                        .updateOrderColumnsVisibility
                }
                onRefresh={handleRefresh}
            />
        </div>
    );
};
