import { useEffect, useMemo, useRef, useState } from 'react';

import { useDispatch, useSelector } from 'react-redux';

import { actions } from 'store/slices';
import type { RootState } from 'store/index';
import { GetLocalidadColumns } from './LocalidadColumns';
import { LayaoutCatalogo } from 'src/shared/catalogos/LayoutCatalogo';
import { ModalLocalidad } from './ModalLocalidad';
import { useCatalog } from 'src/utils/hooks/catalogos/useCatalogo';
import { useShortcut } from 'src/utils/hooks/useShorcut';
import BuscadorConFiltros from 'src/shared/catalogos/BuscadorConFiltros';
import type { _Localidad } from 'models/administracion/catalogos/localidad';

export default () => {
    const lastCatalogsDependencies = useRef<string>('');
    const [validationCatalogs, setValidationCatalogs] = useState<_CatalogValidationRequest>({
        context: 'Localidades',
        catalogs: {},
    });
    const [estadoIdSelect, setEstadoIdSelect] = useState<number>(0);
    const [municipioIdSelect, setMunicipioIdSelect] = useState<number>(0);
    const [paisIdSelect, setPaisIdSelect] = useState<number | null>(null);

    const { estadoCombo } = useSelector(
        (state: RootState) => state.administracion.catalogos.estadoReducer,
    );
    const { municipioCombo } = useSelector(
        (state: RootState) => state.administracion.catalogos.municipioReducer,
    );
    const { paisCombo } = useSelector(
        (state: RootState) => state.administracion.catalogos.paisReducer,
    );
    const { dependenciasCatalogos, dependenciasCatalogosValidation } = useSelector(
        (state: RootState) => state.administracion.catalogos.localidadReducer,
    );

    const dispatch = useDispatch();

    useEffect(() => {
        dispatch(
            actions.administracion.catalogos.localidadActions.getCatalogDependencies(
                validationCatalogs.context,
            ),
        );
    }, []);

    useEffect(() => {
        if (dependenciasCatalogos.dependencies.length === 0) return;
        let catalogsDependencies: Record<string, Date> = {};

        dependenciasCatalogos.dependencies.map((value) => {
            if (value.includes('Pais') && paisCombo) {
                catalogsDependencies.Pais = paisCombo.lastUpdated;
            }
        });
        dependenciasCatalogos.dependencies.map((value) => {
            if (value.includes('Estado') && estadoCombo) {
                catalogsDependencies.Estado = estadoCombo.lastUpdated;
            }
        });
        dependenciasCatalogos.dependencies.map((value) => {
            if (value.includes('Municipio') && municipioCombo) {
                catalogsDependencies.Municipio = municipioCombo.lastUpdated;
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
            actions.administracion.catalogos.localidadActions.getCatalogDependenciesValidation(
                validationCatalogs,
            ),
        );
    }, [validationCatalogs, validationCatalogs.catalogs]);

    useEffect(() => {
        if (dependenciasCatalogosValidation.missingDependencies.length > 0) {
            dispatch(
                actions.administracion.catalogos.estadoActions.getCatalogs(validationCatalogs),
            );
        }
    }, [dependenciasCatalogosValidation, validationCatalogs]);

    useEffect(() => {
        if ((paisIdSelect === 0 && paisIdSelect === null) || !paisIdSelect) {
            setEstadoIdSelect(0);
            return;
        }
    }, [paisIdSelect]);

    useEffect(() => {
        if ((estadoIdSelect === 0 && estadoIdSelect === null) || !estadoIdSelect) {
            setMunicipioIdSelect(0);
            return;
        }
    }, [estadoIdSelect]);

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
    } = useCatalog<_Localidad>({
        actions: {
            getSearch: actions.administracion.catalogos.localidadActions.getSearchLocalidad,
            setCurrentPage: actions.administracion.catalogos.localidadActions.setCurrentPage,
            setPageSize: actions.administracion.catalogos.localidadActions.setPageSize,
        },
        autoSearch: municipioIdSelect !== 0 && estadoIdSelect !== 0,
        extraParams: { municipioId: municipioIdSelect },
        getColumns: GetLocalidadColumns,
        selector: (state) => state.administracion.catalogos.localidadReducer,
    });

    useShortcut({
        callback: () => setShowModal(true),
        keys: ['alt', 'n'],
    });

    const estadosPorPais = useMemo(() => {
        return estadoCombo && estadoCombo.data.filter((item) => item.fk === paisIdSelect);
    }, [estadoCombo?.data, paisIdSelect, estadoIdSelect]);

    const municipiosPorEstado = useMemo(() => {
        return municipioCombo && municipioCombo.data.filter((item) => item.fk === estadoIdSelect);
    }, [municipioCombo?.data, estadoIdSelect]);

    return (
        <div className="flex flex-col h-full relative bg-white">
            <BuscadorConFiltros
                filtros={[
                    {
                        label: 'Pais',
                        name: 'paisIdSelect',
                        onChange: (value) => setPaisIdSelect(value as number),
                        options: paisCombo
                            ? paisCombo.data.map(({ descripcion, id }) => ({
                                  label: descripcion,
                                  value: id,
                              }))
                            : [],
                        type: 'select',
                        value: paisIdSelect as number,
                        width: 260,
                    },
                    {
                        disabled: (paisIdSelect === 0 && paisIdSelect === null) || !paisIdSelect,
                        label: 'Estado',
                        name: 'estadoIdSelect',
                        onChange: (value) => setEstadoIdSelect(value as number),
                        options: estadosPorPais
                            ? estadosPorPais.map(({ descripcion, id }) => ({
                                  label: descripcion,
                                  value: id,
                              }))
                            : [],
                        type: 'select',
                        value: estadoIdSelect as number,
                        width: 260,
                    },
                    {
                        disabled:
                            (estadoIdSelect === 0 && estadoIdSelect === null) || !estadoIdSelect,
                        label: 'Municipio',
                        name: 'municipioIdSelect',
                        onChange: (value) => setMunicipioIdSelect(value as number),
                        options: municipiosPorEstado
                            ? municipiosPorEstado.map(({ descripcion, id }) => ({
                                  label: descripcion,
                                  value: id,
                              }))
                            : [],
                        type: 'select',
                        value: municipioIdSelect as number,
                        width: 260,
                    },
                    {
                        disabled:
                            (estadoIdSelect === 0 && estadoIdSelect === null) || !estadoIdSelect,
                        label: 'Buscar',
                        name: 'searchLocalidad',
                        onChange: (e) => setSearch(e.target.value),
                        placeholder: 'Realizar busqueda...',
                        type: 'input',
                        value: search,
                        width: 260,
                    },
                ]}
                onAddClick={() => setShowModal(true)}
            />
            <LayaoutCatalogo
                catalogSelect={catalogSelect}
                columns={columns}
                deleteFlag={deleteFlag}
                info={info}
                ModalComponent={ModalLocalidad}
                onItemsPerPageChange={handleItemsPerPageChange}
                onPageChange={handlePageChange}
                onRefresh={handleRefresh}
                orderColumns={orderColumns}
                results={results}
                setCatalogSelect={setCatalogSelect}
                setDeleteFlag={setDeleteFlag}
                setShowModal={setShowModal}
                seUpdatetOrderColumns={
                    actions.administracion.catalogos.localidadActions.setUpdatetOrderColumns
                }
                showModal={showModal}
                updateOrderColumnsVisibility={
                    actions.administracion.catalogos.localidadActions.updateOrderColumnsVisibility
                }
            />
        </div>
    );
};
