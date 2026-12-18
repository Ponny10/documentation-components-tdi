import { useDispatch, useSelector } from 'react-redux';

import { actions } from 'store/slices';
import { GetInterpretacionesTextoColumns } from './InterpretacionesTextoColumns';
import { LayaoutCatalogo } from 'src/shared/catalogos/LayoutCatalogo';
import { ModalInterpretacionesTexto } from './ModalInterpretacionesTexto';
import { useCatalog } from 'src/utils/hooks/catalogos/useCatalogo';
import { useShortcut } from 'src/utils/hooks/useShorcut';
import BuscadorConFiltros from 'src/shared/catalogos/BuscadorConFiltros';
import type { _InterpretacionesTexto } from 'models/administracion/catalogos/interpretacionesTexto';
import { useEffect, useState } from 'react';
import type { RootState } from 'store/index';

export default () => {
    const [step, setStep] = useState<number>(1);
    const [validate, setValidate] = useState<boolean>(false);
    const [validationCatalogs, setValidationCatalogs] = useState<_CatalogValidationRequest>({
        context: 'InterpretacionesTexto',
        catalogs: {},
    });
    const { dependenciasCatalogos, dependenciasCatalogosValidation } = useSelector(
        (state: RootState) => state.administracion.catalogos.interpretacionesTextoReducer,
    );

    const { reglasInterpretacionesCombo } = useSelector(
        (state: RootState) => state.administracion.catalogos.reglasInterpretacionesReducer,
    );

    const dispatch = useDispatch();

    useEffect(() => {
        getCatalogosDependientes();
    }, [dependenciasCatalogos, step, dependenciasCatalogosValidation]);

    const getCatalogosDependientes = async () => {
        // * 1. Obtener los catálogos dependientes
        if (dependenciasCatalogos.dependencies.length === 0 && step === 1) {
            dispatch(
                actions.administracion.catalogos.interpretacionesTextoActions.getCatalogDependencies(
                    validationCatalogs.context,
                ),
            );
            setStep(2);
            return;
        }
        // * 2. Validar si existen catálogos persistentes
        if (step === 2) {
            let catalogosPersistentes: Record<string, Date> = {};
            dependenciasCatalogos.dependencies.forEach((value) => {
                if (value === 'ReglasInterpretaciones' && reglasInterpretacionesCombo) {
                    catalogosPersistentes.ReglasInterpretaciones =
                        reglasInterpretacionesCombo.lastUpdated;
                }
                setValidationCatalogs((prev) => ({ ...prev, catalogs: catalogosPersistentes }));
                setValidate(true);
            });
            return;
        }

        // * 3. Validar si los catálogos persistentes están actualizados
        if (step === 3) {
            dispatch(
                actions.administracion.catalogos.interpretacionesTextoActions.getCatalogDependenciesValidation(
                    validationCatalogs,
                ),
            );
            setStep(4);
            return;
        }

        // * 4. Validar si existen catálogos desactualizados
        if (step === 4) {
            if (dependenciasCatalogosValidation.missingDependencies.length > 0) {
                dispatch(
                    actions.administracion.catalogos.interpretacionesTextoActions.getCatalogs(
                        validationCatalogs,
                    ),
                );
            }
            return;
        }
    };

    useEffect(() => {
        if (step === 2 && validate) {
            setStep(3);
        }
    }, [validate, validationCatalogs]);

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
    } = useCatalog<_InterpretacionesTexto>({
        selector: (state) => state.administracion.catalogos.interpretacionesTextoReducer,
        actions: {
            getSearch:
                actions.administracion.catalogos.interpretacionesTextoActions
                    .getSearchInterpretacionesTexto,
            setCurrentPage:
                actions.administracion.catalogos.interpretacionesTextoActions.setCurrentPage,
            setPageSize: actions.administracion.catalogos.interpretacionesTextoActions.setPageSize,
        },
        getColumns: GetInterpretacionesTextoColumns,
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
                ModalComponent={ModalInterpretacionesTexto}
                onItemsPerPageChange={handleItemsPerPageChange}
                onPageChange={handlePageChange}
                orderColumns={orderColumns}
                results={results}
                setCatalogSelect={setCatalogSelect}
                setDeleteFlag={setDeleteFlag}
                setShowModal={setShowModal}
                seUpdatetOrderColumns={
                    actions.administracion.catalogos.interpretacionesTextoActions
                        .setUpdatetOrderColumns
                }
                showModal={showModal}
                updateOrderColumnsVisibility={
                    actions.administracion.catalogos.interpretacionesTextoActions
                        .updateOrderColumnsVisibility
                }
                onRefresh={handleRefresh}
            />
        </div>
    );
};
