import { useDispatch, useSelector } from 'react-redux';

import { actions } from 'store/slices';
import { GetVacacionesUsuarioInternoColumns } from './VacacionesUsuarioInternoColumns';
import { LayaoutCatalogo } from 'src/shared/catalogos/LayoutCatalogo';
import { ModalVacacionesUsuarioInterno } from './ModalVacacionesUsuarioInterno';
import { useCatalog } from 'src/utils/hooks/catalogos/useCatalogo';
import { useShortcut } from 'src/utils/hooks/useShorcut';
import BuscadorConFiltros from 'src/shared/catalogos/BuscadorConFiltros';
import type { _VacacionesUsuarioInterno } from 'models/administracion/catalogos/vacacionesUsuarioInterno';
import { useEffect, useState } from 'react';
import type { RootState } from 'store/index';

export default () => {
    const [step, setStep] = useState<number>(1);
    const [validate, setValidate] = useState<boolean>(false);
    const [validationCatalogs, setValidationCatalogs] = useState<_CatalogValidationRequest>({
        context: 'VacacionesUsuariosInternos',
        catalogs: {},
    });
    const { dependenciasCatalogos, dependenciasCatalogosValidation } = useSelector(
        (state: RootState) => state.administracion.catalogos.vacacionesUsuarioInternoReducer,
    );

    const { usuarioInternoCombo } = useSelector(
        (state: RootState) => state.administracion.catalogos.usuarioInternoReducer,
    );

    const dispatch = useDispatch();

    useEffect(() => {
        getCatalogosDependientes();
    }, [dependenciasCatalogos, step, dependenciasCatalogosValidation]);

    const getCatalogosDependientes = async () => {
        // * 1. Obtener los catálogos dependientes
        if (dependenciasCatalogos.dependencies.length === 0 && step === 1) {
            dispatch(
                actions.administracion.catalogos.vacacionesUsuarioInternoActions.getCatalogDependencies(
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
                if (value === 'UsuariosInterno' && usuarioInternoCombo) {
                    catalogosPersistentes.UsuarioInterno = usuarioInternoCombo.lastUpdated;
                }
                setValidationCatalogs((prev) => ({ ...prev, catalogs: catalogosPersistentes }));
                setValidate(true);
            });
            return;
        }

        // * 3. Validar lo catalogos persistentes si estan actualizados
        if (step === 3) {
            dispatch(
                actions.administracion.catalogos.vacacionesUsuarioInternoActions.getCatalogDependenciesValidation(
                    validationCatalogs,
                ),
            );
            setStep(4);
            return;
        }

        // * 4. Obtener catalogos desactualizados o faltantes
        if (step === 4) {
            if (dependenciasCatalogosValidation.missingDependencies.length > 0) {
                dispatch(
                    actions.administracion.catalogos.vacacionesUsuarioInternoActions.getCatalogs(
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
    } = useCatalog<_VacacionesUsuarioInterno>({
        selector: (state) => state.administracion.catalogos.vacacionesUsuarioInternoReducer,
        actions: {
            getSearch:
                actions.administracion.catalogos.vacacionesUsuarioInternoActions
                    .getSearchVacacionesUsuarioInterno,
            setCurrentPage:
                actions.administracion.catalogos.vacacionesUsuarioInternoActions.setCurrentPage,
            setPageSize:
                actions.administracion.catalogos.vacacionesUsuarioInternoActions.setPageSize,
        },
        getColumns: GetVacacionesUsuarioInternoColumns,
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
                ModalComponent={ModalVacacionesUsuarioInterno}
                onItemsPerPageChange={handleItemsPerPageChange}
                onPageChange={handlePageChange}
                orderColumns={orderColumns}
                results={results}
                setCatalogSelect={setCatalogSelect}
                setDeleteFlag={setDeleteFlag}
                setShowModal={setShowModal}
                seUpdatetOrderColumns={
                    actions.administracion.catalogos.vacacionesUsuarioInternoActions
                        .setUpdatetOrderColumns
                }
                showModal={showModal}
                updateOrderColumnsVisibility={
                    actions.administracion.catalogos.vacacionesUsuarioInternoActions
                        .updateOrderColumnsVisibility
                }
                onRefresh={handleRefresh}
            />
        </div>
    );
};
