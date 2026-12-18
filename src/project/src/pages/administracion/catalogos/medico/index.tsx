import { useEffect, useRef, useState } from 'react';

import { useDispatch, useSelector } from 'react-redux';

import { actions } from 'store/slices';
import type { RootState } from 'store/index';
import { GetMedicoColumns } from './GrupoMedicoColumns';
import { LayaoutCatalogo } from 'src/shared/catalogos/LayoutCatalogo';
import { ModalMedico } from './ModalMedico';
import { useCatalog } from 'src/utils/hooks/catalogos/useCatalogo';
import { useShortcut } from 'src/utils/hooks/useShorcut';
import BuscadorConFiltros from 'src/shared/catalogos/BuscadorConFiltros';
import type { _Medico } from 'models/administracion/catalogos/medico';

export default () => {
    const lastCatalogsDependencies = useRef<string>('');
    const [validationCatalogs, setValidationCatalogs] = useState<_CatalogValidationRequest>({
        context: 'Medicos',
        catalogs: {},
    });

    const { dependenciasCatalogos, dependenciasCatalogosValidation } = useSelector(
        (state: RootState) => state.administracion.catalogos.medicoReducer,
    );

    const { especialidadesCombo } = useSelector(
        (state: RootState) => state.administracion.catalogos.especialidadesReducer,
    );
    const { puestoCombo } = useSelector(
        (state: RootState) => state.administracion.catalogos.puestoReducer,
    );

    const dispatch = useDispatch();

    useEffect(() => {
        dispatch(
            actions.administracion.catalogos.medicoActions.getCatalogDependencies(
                validationCatalogs.context,
            ),
        );
    }, []);

    useEffect(() => {
        if (dependenciasCatalogos.dependencies.length === 0) return;
        let catalogsDependencies: Record<string, Date> = {};

        dependenciasCatalogos.dependencies.map((value) => {
            if (value.includes('Especialidad') && especialidadesCombo) {
                catalogsDependencies.UnidadMedida = especialidadesCombo.lastUpdated;
            }
        });
        dependenciasCatalogos.dependencies.map((value) => {
            if (value.includes('Puesto') && puestoCombo) {
                catalogsDependencies.UnidadMedida = puestoCombo.lastUpdated;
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
            actions.administracion.catalogos.medicoActions.getCatalogDependenciesValidation(
                validationCatalogs,
            ),
        );
    }, [validationCatalogs, validationCatalogs.catalogs]);

    useEffect(() => {
        if (dependenciasCatalogosValidation.missingDependencies.length > 0) {
            dispatch(
                actions.administracion.catalogos.medicoActions.getCatalogs(validationCatalogs),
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
    } = useCatalog<_Medico>({
        actions: {
            getSearch: actions.administracion.catalogos.medicoActions.getSearchMedico,
            setCurrentPage: actions.administracion.catalogos.medicoActions.setCurrentPage,
            setPageSize: actions.administracion.catalogos.medicoActions.setPageSize,
        },
        getColumns: GetMedicoColumns,
        selector: (state: RootState) => state.administracion.catalogos.medicoReducer,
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
                ModalComponent={ModalMedico}
                onItemsPerPageChange={handleItemsPerPageChange}
                onPageChange={handlePageChange}
                orderColumns={orderColumns}
                results={results}
                setCatalogSelect={setCatalogSelect}
                setDeleteFlag={setDeleteFlag}
                setShowModal={setShowModal}
                seUpdatetOrderColumns={
                    actions.administracion.catalogos.medicoActions.setUpdatetOrderColumns
                }
                showModal={showModal}
                updateOrderColumnsVisibility={
                    actions.administracion.catalogos.medicoActions.updateOrderColumnsVisibility
                }
                onRefresh={handleRefresh}
            />
        </div>
    );
};
