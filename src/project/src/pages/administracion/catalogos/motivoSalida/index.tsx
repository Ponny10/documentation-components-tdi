import { useEffect, useRef, useState } from 'react';

import { useDispatch, useSelector } from 'react-redux';

import { actions } from 'store/slices';
import type { RootState } from 'store/index';
import { GetMotivoSalidaColumns } from './MotivoSalidaColumns';
import { LayaoutCatalogo } from 'src/shared/catalogos/LayoutCatalogo';
import { ModalMotivoSalida } from './ModalMotivoSalida';
import { useCatalog } from 'src/utils/hooks/catalogos/useCatalogo';
import { useShortcut } from 'src/utils/hooks/useShorcut';
import BuscadorConFiltros from 'src/shared/catalogos/BuscadorConFiltros';
import type { _MotivoSalida } from 'models/administracion/catalogos/motivoSalida';

export default () => {
    const lastCatalogsDependencies = useRef<string>('');
    const [validationCatalogs, setValidationCatalogs] = useState<_CatalogValidationRequest>({
        context: 'MotivosSalidas',
        catalogs: {},
    });

    const { dependenciasCatalogos, dependenciasCatalogosValidation } = useSelector(
        (state: RootState) => state.administracion.catalogos.motivoSalidaReducer,
    );

    const { motivosRechazoCombo } = useSelector(
        (state: RootState) => state.administracion.catalogos.motivoRechazoReducer,
    );

    const dispatch = useDispatch();

    useEffect(() => {
        dispatch(
            actions.administracion.catalogos.motivoSalidaActions.getCatalogDependencies(
                validationCatalogs.context,
            ),
        );
    }, []);

    useEffect(() => {
        if (dependenciasCatalogos.dependencies.length === 0) return;
        let catalogsDependencies: Record<string, Date> = {};

        dependenciasCatalogos.dependencies.map((value) => {
            if (value.includes('MotivoRechazo') && motivosRechazoCombo) {
                catalogsDependencies.MotivoRechazo = motivosRechazoCombo.lastUpdated;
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
            actions.administracion.catalogos.motivoSalidaActions.getCatalogDependenciesValidation(
                validationCatalogs,
            ),
        );
    }, [validationCatalogs, validationCatalogs.catalogs]);

    useEffect(() => {
        if (dependenciasCatalogosValidation.missingDependencies.length > 0) {
            dispatch(
                actions.administracion.catalogos.motivoSalidaActions.getCatalogs(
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
    } = useCatalog<_MotivoSalida>({
        actions: {
            getSearch: actions.administracion.catalogos.motivoSalidaActions.getSearchMotivoSalida,
            setCurrentPage: actions.administracion.catalogos.motivoSalidaActions.setCurrentPage,
            setPageSize: actions.administracion.catalogos.motivoSalidaActions.setPageSize,
        },
        getColumns: GetMotivoSalidaColumns,
        selector: (state: RootState) => state.administracion.catalogos.motivoSalidaReducer,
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
                ModalComponent={ModalMotivoSalida}
                onItemsPerPageChange={handleItemsPerPageChange}
                onPageChange={handlePageChange}
                orderColumns={orderColumns}
                results={results}
                setCatalogSelect={setCatalogSelect}
                setDeleteFlag={setDeleteFlag}
                setShowModal={setShowModal}
                seUpdatetOrderColumns={
                    actions.administracion.catalogos.motivoSalidaActions.setUpdatetOrderColumns
                }
                showModal={showModal}
                updateOrderColumnsVisibility={
                    actions.administracion.catalogos.motivoSalidaActions
                        .updateOrderColumnsVisibility
                }
                onRefresh={handleRefresh}
            />
        </div>
    );
};
