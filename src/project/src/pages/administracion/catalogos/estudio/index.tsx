import { useSelector } from 'react-redux';

import { actions } from 'store/slices';
import type { RootState } from 'store/index';
import { GetEstudioColumns } from './EstudioColumns';
import { LayaoutCatalogo } from 'src/shared/catalogos/LayoutCatalogo';
import { ModalEstudio } from './ModalEstudio';
import { useCatalog } from 'src/utils/hooks/catalogos/useCatalogo';
import { useShortcut } from 'src/utils/hooks/useShorcut';
import BuscadorConFiltros from 'src/shared/catalogos/BuscadorConFiltros';
import { useGetCatalogosDependiente } from 'src/utils/hooks/catalogos/useGetCatalogosDependientes';

export default () => {
    const { claveIntegradorCombo } = useSelector(
        (state: RootState) => state.administracion.catalogos.claveIntegradorReducer,
    );
    const { seccionesCombo } = useSelector(
        (state: RootState) => state.administracion.catalogos.seccionReducer,
    );
    const { indicacionesCombo } = useSelector(
        (state: RootState) => state.administracion.catalogos.indicacionReducer,
    );
    const { unidadMedidas } = useSelector(
        (state: RootState) => state.administracion.catalogos.unidadMedidaReducer,
    );
    const { tipoDatoCombo } = useSelector(
        (state: RootState) => state.administracion.catalogos.tipoDatoReducer,
    );
    const { tipoProcesamientoCombo } = useSelector(
        (state: RootState) => state.administracion.catalogos.tipoProcesamientoReducer,
    );
    const { tipoEdadMedidaCombo } = useSelector(
        (state: RootState) => state.administracion.catalogos.tipoEdadMedidaReducer,
    );
    const { sexoCombo } = useSelector(
        (state: RootState) => state.administracion.catalogos.sexoReducer,
    );
    const { tipoMetodoInterpretacionCombo } = useSelector(
        (state: RootState) => state.administracion.catalogos.tipoMetodoInterpretacionReducer,
    );

    useGetCatalogosDependiente({
        context: 'Estudios',
        selector: (state: RootState) => state.administracion.catalogos.estudioReducer,
        catalogosDependientes: {
            Secciones: seccionesCombo,
            Indicaciones: indicacionesCombo,
            ClaveIntegrador: claveIntegradorCombo,
        },
        actions: {
            getCatalogDependencies:
                actions.administracion.catalogos.estudioActions.getCatalogDependencies,
            getCatalogDependenciesValidation:
                actions.administracion.catalogos.estudioActions.getCatalogDependenciesValidation,
            getCatalogs: actions.administracion.catalogos.estudioActions.getCatalogs,
        },
    });

    useGetCatalogosDependiente({
        context: 'Analitos',
        selector: (state: RootState) => state.administracion.catalogos.analitoReducer,
        catalogosDependientes: {
            UnidadMedida: unidadMedidas,
            TipoDato: tipoDatoCombo,
            TipoProcesamiento: tipoProcesamientoCombo,
        },
        actions: {
            getCatalogDependencies:
                actions.administracion.catalogos.analitoActions.getCatalogDependencies,
            getCatalogDependenciesValidation:
                actions.administracion.catalogos.analitoActions.getCatalogDependenciesValidation,
            getCatalogs: actions.administracion.catalogos.analitoActions.getCatalogs,
        },
    });

    useGetCatalogosDependiente({
        context: 'ReglasInterpretaciones',
        selector: (state) => state.administracion.catalogos.reglasInterpretacionesReducer,
        catalogosDependientes: {
            TipoEdadMedida: tipoEdadMedidaCombo,
            Sexo: sexoCombo,
            TipoMetodoInterpretacion: tipoMetodoInterpretacionCombo,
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
    } = useCatalog({
        actions: {
            getSearch: actions.administracion.catalogos.estudioActions.getSearchEstudio,
            setCurrentPage: actions.administracion.catalogos.estudioActions.setCurrentPage,
            setPageSize: actions.administracion.catalogos.estudioActions.setPageSize,
        },
        getColumns: GetEstudioColumns,
        selector: (state) => state.administracion.catalogos.estudioReducer,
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
                ModalComponent={ModalEstudio}
                onItemsPerPageChange={handleItemsPerPageChange}
                onPageChange={handlePageChange}
                orderColumns={orderColumns}
                results={results}
                setCatalogSelect={setCatalogSelect}
                setDeleteFlag={setDeleteFlag}
                setShowModal={setShowModal}
                seUpdatetOrderColumns={
                    actions.administracion.catalogos.estudioActions.setUpdatetOrderColumns
                }
                showModal={showModal}
                updateOrderColumnsVisibility={
                    actions.administracion.catalogos.estudioActions.updateOrderColumnsVisibility
                }
                onRefresh={handleRefresh}
            />
        </div>
    );
};
