import { useEffect, useRef, useState } from 'react';

import { useDispatch, useSelector } from 'react-redux';

import { actions } from 'store/slices';
import type { RootState } from 'store/index';
import { GetAnalitoColumns } from './AnalitoColumns';
import { LayaoutCatalogo } from 'src/shared/catalogos/LayoutCatalogo';
import { ModalAnalito } from './ModalAnalito';
import { useCatalog } from 'src/utils/hooks/catalogos/useCatalogo';
import { useShortcut } from 'src/utils/hooks/useShorcut';
import BuscadorConFiltros from 'src/shared/catalogos/BuscadorConFiltros';
import type { _Analito } from 'models/administracion/catalogos/analito';

export default () => {
    const lastCatalogsDependencies = useRef<string>('');
    const [validationCatalogs, setValidationCatalogs] = useState<_CatalogValidationRequest>({
        context: 'Analitos',
        catalogs: {},
    });

    const { dependenciasCatalogos, dependenciasCatalogosValidation } = useSelector(
        (state: RootState) => state.administracion.catalogos.analitoReducer,
    );

    const { estudiosCombo } = useSelector(
        (state: RootState) => state.administracion.catalogos.estudioReducer,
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
    const { grupoResultadoReferenciasCombo } = useSelector(
        (state: RootState) => state.administracion.catalogos.grupoResultadoReferanciasReducer,
    );

    const dispatch = useDispatch();

    useEffect(() => {
        dispatch(
            actions.administracion.catalogos.analitoActions.getCatalogDependencies(
                validationCatalogs.context,
            ),
        );
    }, []);

    useEffect(() => {
        if (dependenciasCatalogos.dependencies.length === 0) return;
        let catalogsDependencies: Record<string, Date> = {};

        dependenciasCatalogos.dependencies.map((value) => {
            if (value.includes('Estudio') && estudiosCombo) {
                catalogsDependencies.Estudio = estudiosCombo.lastUpdated;
            }
        });
        dependenciasCatalogos.dependencies.map((value) => {
            if (value.includes('UnidadMedida') && unidadMedidas) {
                catalogsDependencies.UnidadMedida = unidadMedidas.lastUpdated;
            }
        });
        dependenciasCatalogos.dependencies.map((value) => {
            if (value.includes('TipoDato') && tipoDatoCombo) {
                catalogsDependencies.TipoDato = tipoDatoCombo.lastUpdated;
            }
        });
        dependenciasCatalogos.dependencies.map((value) => {
            if (value.includes('TipoProcesamiento') && tipoProcesamientoCombo) {
                catalogsDependencies.TipoProcesamiento = tipoProcesamientoCombo.lastUpdated;
            }
        });
        dependenciasCatalogos.dependencies.map((value) => {
            if (value.includes('GrupoResultadoReferencia') && grupoResultadoReferenciasCombo) {
                catalogsDependencies.GrupoResultadoReferencia =
                    grupoResultadoReferenciasCombo.lastUpdated;
            }
        });

        setValidationCatalogs((prev) => {
            if (JSON.stringify(prev.catalogs) === JSON.stringify(catalogsDependencies)) {
                return prev;
            }
            return {
                ...prev,
                catalogs: catalogsDependencies,
            };
        });
    }, [
        dependenciasCatalogos.dependencies,
        estudiosCombo,
        unidadMedidas,
        tipoDatoCombo,
        tipoProcesamientoCombo,
        grupoResultadoReferenciasCombo,
    ]);

    useEffect(() => {
        const serialized = JSON.stringify(validationCatalogs);
        if (serialized === lastCatalogsDependencies.current) return;
        lastCatalogsDependencies.current = serialized;
        dispatch(
            actions.administracion.catalogos.analitoActions.getCatalogDependenciesValidation(
                validationCatalogs,
            ),
        );
    }, [validationCatalogs, validationCatalogs.catalogs]);

    useEffect(() => {
        if (dependenciasCatalogosValidation.missingDependencies.length > 0) {
            dispatch(
                actions.administracion.catalogos.analitoActions.getCatalogs(validationCatalogs),
            );
        }
    }, [dependenciasCatalogosValidation, validationCatalogs]);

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
    } = useCatalog<_Analito>({
        actions: {
            getSearch: actions.administracion.catalogos.analitoActions.getSearchAnalito,
            setCurrentPage: actions.administracion.catalogos.analitoActions.setCurrentPage,
            setPageSize: actions.administracion.catalogos.analitoActions.setPageSize,
        },
        getColumns: GetAnalitoColumns,
        selector: (state: RootState) => state.administracion.catalogos.analitoReducer,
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
                        placeholder: 'Realizar ,busqueda...',
                        type: 'input',
                        value: search,
                        width: 360,
                    },
                ]}
            />
            <LayaoutCatalogo
                catalogSelect={catalogSelect}
                columns={columns}
                deleteFlag={deleteFlag}
                info={info}
                ModalComponent={ModalAnalito}
                onItemsPerPageChange={handleItemsPerPageChange}
                onPageChange={handlePageChange}
                orderColumns={orderColumns}
                results={results}
                setCatalogSelect={setCatalogSelect}
                setDeleteFlag={setDeleteFlag}
                setShowModal={setShowModal}
                seUpdatetOrderColumns={
                    actions.administracion.catalogos.analitoActions.setUpdatetOrderColumns
                }
                showModal={showModal}
                updateOrderColumnsVisibility={
                    actions.administracion.catalogos.analitoActions.updateOrderColumnsVisibility
                }
                onRefresh={handleRefresh}
            />
        </div>
    );
};
