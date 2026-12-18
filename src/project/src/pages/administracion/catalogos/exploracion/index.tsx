import { useEffect, useRef, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';

import { actions } from 'store/slices';
import type { RootState } from 'store/index';
import { useShortcut } from 'src/utils/hooks/useShorcut';
import type { _Exploracion } from 'models/administracion/catalogos/exploracion';
import { ModalExploracion } from './ModalExploracion';
import { GetExploracionColumns } from './ExploracionColumns';
import { useCatalog } from 'src/utils/hooks/catalogos/useCatalogo';
import BuscadorConFiltros from 'src/shared/catalogos/BuscadorConFiltros';
import { LayaoutCatalogo } from 'src/shared/catalogos/LayoutCatalogo';

export default () => {
    const dispatch = useDispatch();
    const lastCatalogsDependencies = useRef<string>('');
    const [validationCatalogs, setValidationCatalogs] = useState<_CatalogValidationRequest>({
        context: 'Exploraciones',
        catalogs: {},
    });

    const { dependenciasCatalogos, dependenciasCatalogosValidation } = useSelector(
        (state: RootState) => state.administracion.catalogos.exploracionReducer,
    );
    const { tiposExploracionCombo } = useSelector(
        (state: RootState) => state.administracion.catalogos.tipoExploracionReducer,
    );

    useEffect(() => {
        dispatch(
            actions.administracion.catalogos.exploracionActions.getCatalogDependencies(
                validationCatalogs.context,
            ),
        );
    }, []);

    useEffect(() => {
        if (dependenciasCatalogos.dependencies.length === 0) return;
        let catalogsDependencies: Record<string, Date> = {};

        dependenciasCatalogos.dependencies.map((value) => {
            if (value.includes('TipoExploracion') && tiposExploracionCombo) {
                catalogsDependencies.TipoExploracion = tiposExploracionCombo.lastUpdated;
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
            actions.administracion.catalogos.exploracionActions.getCatalogDependenciesValidation(
                validationCatalogs,
            ),
        );
    }, [validationCatalogs, validationCatalogs.catalogs]);

    useEffect(() => {
        if (dependenciasCatalogosValidation.missingDependencies.length > 0) {
            dispatch(
                actions.administracion.catalogos.exploracionActions.getCatalogs(validationCatalogs),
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
    } = useCatalog<_Exploracion>({
        selector: (state) => state.administracion.catalogos.exploracionReducer,
        actions: {
            getSearch: actions.administracion.catalogos.exploracionActions.getSearchExploracion,
            setCurrentPage: actions.administracion.catalogos.exploracionActions.setCurrentPage,
            setPageSize: actions.administracion.catalogos.exploracionActions.setPageSize,
        },
        getColumns: GetExploracionColumns,
    });

    useShortcut({
        callback: () => setShowModal(true),
        keys: ['alt', 'n'],
    });
    console.log(columns);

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
                ModalComponent={ModalExploracion}
                onItemsPerPageChange={handleItemsPerPageChange}
                onPageChange={handlePageChange}
                orderColumns={orderColumns}
                results={results}
                setCatalogSelect={setCatalogSelect}
                setDeleteFlag={setDeleteFlag}
                setShowModal={setShowModal}
                seUpdatetOrderColumns={
                    actions.administracion.catalogos.exploracionActions.setUpdatetOrderColumns
                }
                showModal={showModal}
                updateOrderColumnsVisibility={
                    actions.administracion.catalogos.exploracionActions.updateOrderColumnsVisibility
                }
                onRefresh={handleRefresh}
            />
        </div>
    );
};
