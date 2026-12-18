import { useMemo, useState } from 'react';
import { useDispatch } from 'react-redux';

import { actions } from 'store/slices';
import type { _Control } from 'models/administracion/catalogos/control';
import type { _ControlCodigo } from 'models/administracion/catalogos/controlCodigo';
import type { _ResultadoCalidad } from 'models/administracion/catalogos/resultadoCalidad';
import { useCatalog } from 'src/utils/hooks/catalogos/useCatalogo';
import { useShortcut } from 'src/utils/hooks/useShorcut';
import BuscadorConFiltros from 'src/shared/catalogos/BuscadorConFiltros';
import { LayaoutCatalogo } from 'src/shared/catalogos/LayoutCatalogo';
import Button from 'components/Button';
import { ModalControl } from './ModalControl';
import { ModalControlCodigo } from './ModalControlCodigo';
import { ModalResultadoCalidad } from './ModalResultadoCalidad';
import { GetControlColumns } from './ControlColumns';
import { GetControlCodigoColumns } from './ControlCodigoColumns';
import { GetResultadoCalidadColumns } from './ResultadoCalidadColumns';

export default () => {
    const dispatch = useDispatch();
    const [controlSelect, setControlSelect] = useState<_Control>();
    const [pruebaSelect, setPruebaSelect] = useState<_ControlCodigo>();

    const controlCatalog = useCatalog<_Control>({
        selector: (state) => state.administracion.catalogos.controlReducer,
        actions: {
            getSearch: actions.administracion.catalogos.controlActions.getSearchControl,
            setCurrentPage: actions.administracion.catalogos.controlActions.setCurrentPage,
            setPageSize: actions.administracion.catalogos.controlActions.setPageSize,
        },
        getColumns: (params) =>
            GetControlColumns({
                ...params,
                onOpenPruebas: (control) => {
                    setControlSelect(control);
                    setPruebaSelect(undefined);
                },
            }),
    });

    const pruebaCatalog = useCatalog<_ControlCodigo>({
        selector: (state) => state.administracion.catalogos.controlCodigoReducer,
        actions: {
            getSearch: actions.administracion.catalogos.controlCodigoActions.getSearchControlCodigo,
            setCurrentPage: actions.administracion.catalogos.controlCodigoActions.setCurrentPage,
            setPageSize: actions.administracion.catalogos.controlCodigoActions.setPageSize,
        },
        autoSearch: !!controlSelect,
        extraParams: { parentId: controlSelect?.controlId },
        getColumns: (params) =>
            GetControlCodigoColumns({
                ...params,
                onOpenResultados: (prueba) => setPruebaSelect(prueba),
            }),
    });

    const resultadoCatalog = useCatalog<_ResultadoCalidad>({
        selector: (state) => state.administracion.catalogos.resultadoCalidadReducer,
        actions: {
            getSearch:
                actions.administracion.catalogos.resultadoCalidadActions.getSearchResultadoCalidad,
            setCurrentPage: actions.administracion.catalogos.resultadoCalidadActions.setCurrentPage,
            setPageSize: actions.administracion.catalogos.resultadoCalidadActions.setPageSize,
        },
        autoSearch: !!pruebaSelect,
        extraParams: { parentId: pruebaSelect?.calidadResultadoId },
        getColumns: GetResultadoCalidadColumns,
    });

    useShortcut({
        callback: () => {
            if (pruebaSelect) {
                resultadoCatalog.setShowModal(true);
                return;
            }

            if (controlSelect) {
                pruebaCatalog.setShowModal(true);
                return;
            }

            controlCatalog.setShowModal(true);
        },
        keys: ['alt', 'n'],
    });

    const sectionTitle = useMemo(() => {
        if (pruebaSelect) return `Resultados de prueba: ${pruebaSelect.descripcion}`;
        if (controlSelect) return `Pruebas de control: ${controlSelect.descripcion}`;
        return 'Controles';
    }, [controlSelect, pruebaSelect]);

    const sectionSubtitle = useMemo(() => {
        if (pruebaSelect) return `Codigo: ${pruebaSelect.codigo}`;
        if (controlSelect) return `${controlSelect.marca} | Lote ${controlSelect.lote}`;
        return 'Catálogo de control de calidad';
    }, [controlSelect, pruebaSelect]);

    const renderHeader = () => (
        <div className="flex items-center justify-between mb-3">
            <div>
                <h2 className="text-xl font-semibold text-base-700">{sectionTitle}</h2>
                <p className="text-sm text-base-500">{sectionSubtitle}</p>
            </div>
            <div className="flex gap-2">
                {!controlSelect && !pruebaSelect && (
                    <>
                        <Button
                            text="Westgard"
                            onClick={() =>
                                dispatch(
                                    actions.dashboard.tabs.addTab({
                                        path: 'controldecalidad/westgard',
                                        label: 'Westgard',
                                    }),
                                )
                            }
                        />
                        <Button
                            text="Trending"
                            onClick={() =>
                                dispatch(
                                    actions.dashboard.tabs.addTab({
                                        path: 'controldecalidad/trending',
                                        label: 'Trending',
                                    }),
                                )
                            }
                        />
                        <Button
                            text="Shift Analysis"
                            onClick={() =>
                                dispatch(
                                    actions.dashboard.tabs.addTab({
                                        path: 'controldecalidad/shiftanalysis',
                                        label: 'Shift Analysis',
                                    }),
                                )
                            }
                        />
                    </>
                )}
                {controlSelect && !pruebaSelect && (
                    <Button
                        text="Volver a controles"
                        svgName="box_arrow_left"
                        onClick={() => {
                            setControlSelect(undefined);
                            pruebaCatalog.setShowModal(false);
                        }}
                        className="min-w-32"
                    />
                )}
                {pruebaSelect && (
                    <Button
                        text="Volver a pruebas"
                        svgName="box_arrow_left"
                        onClick={() => {
                            setPruebaSelect(undefined);
                            resultadoCatalog.setShowModal(false);
                        }}
                        className="min-w-32"
                    />
                )}
            </div>
        </div>
    );

    return (
        <div className="flex flex-col h-full relative bg-white p-2">
            {renderHeader()}

            {!controlSelect && (
                <>
                    <BuscadorConFiltros
                        filtros={[
                            {
                                label: 'Buscar',
                                name: 'searchControl',
                                onChange: (e) => controlCatalog.setSearch(e.target.value),
                                placeholder: 'Buscar controles...',
                                type: 'input',
                                value: controlCatalog.search,
                                width: 360,
                            },
                        ]}
                        onAddClick={() => controlCatalog.setShowModal(true)}
                    />
                    <LayaoutCatalogo
                        catalogSelect={controlCatalog.catalogSelect}
                        columns={controlCatalog.columns}
                        deleteFlag={controlCatalog.deleteFlag}
                        info={controlCatalog.info}
                        ModalComponent={ModalControl}
                        onItemsPerPageChange={controlCatalog.handleItemsPerPageChange}
                        onPageChange={controlCatalog.handlePageChange}
                        onRefresh={controlCatalog.handleRefresh}
                        orderColumns={controlCatalog.orderColumns}
                        results={controlCatalog.results}
                        setCatalogSelect={controlCatalog.setCatalogSelect}
                        setDeleteFlag={controlCatalog.setDeleteFlag}
                        setShowModal={controlCatalog.setShowModal}
                        seUpdatetOrderColumns={
                            actions.administracion.catalogos.controlActions.setUpdatetOrderColumns
                        }
                        showModal={controlCatalog.showModal}
                        updateOrderColumnsVisibility={
                            actions.administracion.catalogos.controlActions
                                .updateOrderColumnsVisibility
                        }
                    />
                </>
            )}

            {controlSelect && !pruebaSelect && (
                <>
                    <BuscadorConFiltros
                        filtros={[
                            {
                                label: 'Buscar',
                                name: 'searchPrueba',
                                onChange: (e) => pruebaCatalog.setSearch(e.target.value),
                                placeholder: 'Buscar pruebas...',
                                type: 'input',
                                value: pruebaCatalog.search,
                                width: 360,
                            },
                        ]}
                        onAddClick={() => pruebaCatalog.setShowModal(true)}
                    />
                    <LayaoutCatalogo
                        catalogSelect={pruebaCatalog.catalogSelect}
                        columns={pruebaCatalog.columns}
                        deleteFlag={pruebaCatalog.deleteFlag}
                        info={pruebaCatalog.info}
                        ModalComponent={(props) => (
                            <ModalControlCodigo {...props} controlFk={controlSelect.controlId} />
                        )}
                        onItemsPerPageChange={pruebaCatalog.handleItemsPerPageChange}
                        onPageChange={pruebaCatalog.handlePageChange}
                        onRefresh={pruebaCatalog.handleRefresh}
                        orderColumns={pruebaCatalog.orderColumns}
                        results={pruebaCatalog.results}
                        setCatalogSelect={pruebaCatalog.setCatalogSelect}
                        setDeleteFlag={pruebaCatalog.setDeleteFlag}
                        setShowModal={pruebaCatalog.setShowModal}
                        seUpdatetOrderColumns={
                            actions.administracion.catalogos.controlCodigoActions
                                .setUpdatetOrderColumns
                        }
                        showModal={pruebaCatalog.showModal}
                        updateOrderColumnsVisibility={
                            actions.administracion.catalogos.controlCodigoActions
                                .updateOrderColumnsVisibility
                        }
                    />
                </>
            )}

            {pruebaSelect && (
                <>
                    <BuscadorConFiltros
                        filtros={[
                            {
                                label: 'Buscar',
                                name: 'searchResultado',
                                onChange: (e) => resultadoCatalog.setSearch(e.target.value),
                                placeholder: 'Buscar resultados...',
                                type: 'input',
                                value: resultadoCatalog.search,
                                width: 360,
                            },
                        ]}
                        onAddClick={() => resultadoCatalog.setShowModal(true)}
                    />
                    <LayaoutCatalogo
                        catalogSelect={resultadoCatalog.catalogSelect}
                        columns={resultadoCatalog.columns}
                        deleteFlag={resultadoCatalog.deleteFlag}
                        info={resultadoCatalog.info}
                        ModalComponent={(props) => (
                            <ModalResultadoCalidad
                                {...props}
                                calidadResultadoFk={pruebaSelect.calidadResultadoId}
                            />
                        )}
                        onItemsPerPageChange={resultadoCatalog.handleItemsPerPageChange}
                        onPageChange={resultadoCatalog.handlePageChange}
                        onRefresh={resultadoCatalog.handleRefresh}
                        orderColumns={resultadoCatalog.orderColumns}
                        results={resultadoCatalog.results}
                        setCatalogSelect={resultadoCatalog.setCatalogSelect}
                        setDeleteFlag={resultadoCatalog.setDeleteFlag}
                        setShowModal={resultadoCatalog.setShowModal}
                        seUpdatetOrderColumns={
                            actions.administracion.catalogos.resultadoCalidadActions
                                .setUpdatetOrderColumns
                        }
                        showModal={resultadoCatalog.showModal}
                        updateOrderColumnsVisibility={
                            actions.administracion.catalogos.resultadoCalidadActions
                                .updateOrderColumnsVisibility
                        }
                    />
                </>
            )}
        </div>
    );
};
