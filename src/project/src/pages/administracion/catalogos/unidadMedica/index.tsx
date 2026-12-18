import { useEffect, useRef, useState } from 'react';

import { useDispatch, useSelector } from 'react-redux';

import { actions } from 'store/slices';
import type { RootState } from 'store/index';
import { GetUnidadMedicaColumns } from './UnidadMedicaColumns';
import { LayaoutCatalogo } from 'src/shared/catalogos/LayoutCatalogo';
import { ModalUnidadMedica } from './ModalUnidadMedica';
import { useCatalog } from 'src/utils/hooks/catalogos/useCatalogo';
import { useShortcut } from 'src/utils/hooks/useShorcut';
import BuscadorConFiltros from 'src/shared/catalogos/BuscadorConFiltros';
import type { _UnidadMedica } from 'models/administracion/catalogos/unidadMedica';

export default () => {
    const lastCatalogsDependencies = useRef<string>('');
    const [validationCatalogs, setValidationCatalogs] = useState<_CatalogValidationRequest>({
        context: 'UnidadesMedicas',
        catalogs: {},
    });

    const { dependenciasCatalogos, dependenciasCatalogosValidation } = useSelector(
        (state: RootState) => state.administracion.catalogos.unidadMedicaReducer,
    );

    const { delegacionCombo } = useSelector(
        (state: RootState) => state.administracion.catalogos.delegacionReducer,
    );
    const { tipoUnidadMedicaCombo } = useSelector(
        (state: RootState) => state.administracion.catalogos.tipoUnidadMedicaReducer,
    );

    const dispatch = useDispatch();

    useEffect(() => {
        dispatch(
            actions.administracion.catalogos.unidadMedicaActions.getCatalogDependencies(
                validationCatalogs.context,
            ),
        );
    }, []);

    useEffect(() => {
        if (dependenciasCatalogos.dependencies.length === 0) return;
        let catalogsDependencies: Record<string, Date> = {};

        dependenciasCatalogos.dependencies.map((value) => {
            if (value.includes('Delegacion') && delegacionCombo) {
                catalogsDependencies.Sexo = delegacionCombo.lastUpdated;
            }
        });
        dependenciasCatalogos.dependencies.map((value) => {
            if (value.includes('TipoUnidadMedica') && tipoUnidadMedicaCombo) {
                catalogsDependencies.TipoUnidadMedica = tipoUnidadMedicaCombo.lastUpdated;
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
    }, [dependenciasCatalogos.dependencies]);

    useEffect(() => {
        const serialized = JSON.stringify(validationCatalogs);
        if (serialized === lastCatalogsDependencies.current) return;
        lastCatalogsDependencies.current = serialized;
        dispatch(
            actions.administracion.catalogos.unidadMedicaActions.getCatalogDependenciesValidation(
                validationCatalogs,
            ),
        );
    }, [validationCatalogs, validationCatalogs.catalogs]);

    useEffect(() => {
        if (dependenciasCatalogosValidation.missingDependencies.length > 0) {
            dispatch(
                actions.administracion.catalogos.unidadMedicaActions.getCatalogs(
                    validationCatalogs,
                ),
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
    } = useCatalog<_UnidadMedica>({
        actions: {
            getSearch: actions.administracion.catalogos.unidadMedicaActions.getSearchUnidadMedica,
            setCurrentPage: actions.administracion.catalogos.unidadMedicaActions.setCurrentPage,
            setPageSize: actions.administracion.catalogos.unidadMedicaActions.setPageSize,
        },
        getColumns: GetUnidadMedicaColumns,
        selector: (state: RootState) => state.administracion.catalogos.unidadMedicaReducer,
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
                onAddClick={() => setShowModal(true)}
            />
            <LayaoutCatalogo
                catalogSelect={catalogSelect}
                columns={columns}
                deleteFlag={deleteFlag}
                info={info}
                ModalComponent={ModalUnidadMedica}
                onItemsPerPageChange={handleItemsPerPageChange}
                onPageChange={handlePageChange}
                orderColumns={orderColumns}
                results={results}
                setCatalogSelect={setCatalogSelect}
                setDeleteFlag={setDeleteFlag}
                setShowModal={setShowModal}
                seUpdatetOrderColumns={
                    actions.administracion.catalogos.unidadMedicaActions.setUpdatetOrderColumns
                }
                showModal={showModal}
                updateOrderColumnsVisibility={
                    actions.administracion.catalogos.unidadMedicaActions
                        .updateOrderColumnsVisibility
                }
                onRefresh={handleRefresh}
            />
        </div>
    );
};
