import { useSelector } from 'react-redux';

import { actions } from 'store/slices';
import { GetReglasInterpretacionesColumns } from './ReglasInterpretacionesColumns';
import { LayaoutCatalogo } from 'src/shared/catalogos/LayoutCatalogo';
import { ModalReglasInterpretaciones } from './ModalReglasInterpretaciones';
import { useCatalog } from 'src/utils/hooks/catalogos/useCatalogo';
import { useShortcut } from 'src/utils/hooks/useShorcut';
import BuscadorConFiltros from 'src/shared/catalogos/BuscadorConFiltros';
import type { _ReglasInterpretaciones } from 'models/administracion/catalogos/reglasInterpretaciones';
import type { RootState } from 'store/index';
import { useGetCatalogosDependiente } from 'src/utils/hooks/catalogos/useGetCatalogosDependientes';

export default () => {
    const { tipoEdadMedidaCombo } = useSelector(
        (state: RootState) => state.administracion.catalogos.tipoEdadMedidaReducer,
    );

    const { sexoCombo } = useSelector(
        (state: RootState) => state.administracion.catalogos.sexoReducer,
    );

    const { tipoMetodoInterpretacionCombo } = useSelector(
        (state: RootState) => state.administracion.catalogos.tipoMetodoInterpretacionReducer,
    );

    const { analitoCombo } = useSelector(
        (state: RootState) => state.administracion.catalogos.analitoReducer,
    );

    useGetCatalogosDependiente({
        context: 'ReglasInterpretaciones',
        selector: (state) => state.administracion.catalogos.reglasInterpretacionesReducer,
        catalogosDependientes: {
            TipoEdadMedida: tipoEdadMedidaCombo,
            Sexo: sexoCombo,
            TipoMetodoInterpretacion: tipoMetodoInterpretacionCombo,
            Analito: analitoCombo,
        },
        actions: {
            getCatalogDependencies:
                actions.administracion.catalogos.reglasInterpretacionesActions
                    .getCatalogDependencies,
            getCatalogDependenciesValidation:
                actions.administracion.catalogos.reglasInterpretacionesActions
                    .getCatalogDependenciesValidation,
            getCatalogs: actions.administracion.catalogos.reglasInterpretacionesActions.getCatalogs,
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
    } = useCatalog<_ReglasInterpretaciones>({
        selector: (state) => state.administracion.catalogos.reglasInterpretacionesReducer,
        actions: {
            getSearch:
                actions.administracion.catalogos.reglasInterpretacionesActions
                    .getSearchReglasInterpretaciones,
            setCurrentPage:
                actions.administracion.catalogos.reglasInterpretacionesActions.setCurrentPage,
            setPageSize: actions.administracion.catalogos.reglasInterpretacionesActions.setPageSize,
        },
        getColumns: GetReglasInterpretacionesColumns,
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
                ModalComponent={ModalReglasInterpretaciones}
                onItemsPerPageChange={handleItemsPerPageChange}
                onPageChange={handlePageChange}
                orderColumns={orderColumns}
                results={results}
                setCatalogSelect={setCatalogSelect}
                setDeleteFlag={setDeleteFlag}
                setShowModal={setShowModal}
                seUpdatetOrderColumns={
                    actions.administracion.catalogos.reglasInterpretacionesActions
                        .setUpdatetOrderColumns
                }
                showModal={showModal}
                updateOrderColumnsVisibility={
                    actions.administracion.catalogos.reglasInterpretacionesActions
                        .updateOrderColumnsVisibility
                }
                onRefresh={handleRefresh}
            />
        </div>
    );
};
