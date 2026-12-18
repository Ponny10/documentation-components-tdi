import { useCallback, useEffect, useMemo, useState, type ChangeEvent } from 'react';

import { useDispatch, useSelector } from 'react-redux';

import { actions, type RootState } from 'src/store/slices';
import { EgresosExternosColumns } from './EgresosExternosColumns';
import { Input } from 'components/Input';
import { Pagination } from 'components/Pagination';
import { Svg } from 'components/Svg';
import { Table } from 'components/Table';
import { toColumnPreferences } from 'src/utils/mappers/baseCatalogs';
import { useColumnManager } from 'src/utils/hooks/useColumnManager';
import { useDebounce } from 'src/utils/hooks/useDebounce';
import { useGetCatalogosDependiente } from 'src/utils/hooks/catalogos/useGetCatalogosDependientes';
import ColumnManager from 'components/ColumnManager';
import ModalConfirmAction from 'src/shared/general/ModalConfirmAction';
import ModalEgresoExterno from './ModalEgresoExterno';
import type { _EgresoExternoResponse } from 'models/bancoDeSangre/egresosExternos';
import type { _EgresoExternoSearch } from 'models/bancoDeSangre/egresosExternos';

export const EgresosExternosPage = () => {
    const dispatch = useDispatch();
    const [search, setSearch] = useState('');
    const [showModalDelete, setShowModalDelete] = useState(false);
    const [showModalEgresoExterno, setShowModalEgresoExterno] = useState(false);
    const [showModalEgresoDetalle, setShowModalEgresoDetalle] = useState(false);
    const [egresoToDelete, setEgresoToDelete] = useState<_EgresoExternoResponse | null>(null);
    const { unidadMedicaCombo } = useSelector(
        (state: RootState) => state.administracion.catalogos.unidadMedicaReducer,
    );
    const { tipoEnvioCombo } = useSelector(
        (state: RootState) => state.administracion.catalogos.tipoEnvioReducer,
    );
    const { tipoTransporteCombo } = useSelector(
        (state: RootState) => state.administracion.catalogos.tipoTransporteReducer,
    );
    const { response, orderColumns, selectedEgreso, loadingEgreso } = useSelector(
        (state: RootState) => state.bancoDeSangre.egresosExternos,
    );
    const { info } = response.data;

    const searchEgresosExternos = useCallback(
        (params: _EgresoExternoSearch) =>
            dispatch(actions.bancoDeSangre.egresosExternos.getEgresosExternosSearch(params)),
        [dispatch],
    );
    const { debounced } = useDebounce(searchEgresosExternos, 300);

    useEffect(() => {
        dispatch(actions.bancoDeSangre.egresosExternos.setCurrentPage(1));
    }, [dispatch, search]);

    useEffect(() => {
        debounced({
            busqueda: search,
            page: info.currentPage,
            pageSize: info.pageSize,
        });
    }, [debounced, info.currentPage, info.pageSize, search]);

    useGetCatalogosDependiente({
        context: 'EgresosExternos',
        selector: (state: RootState) => state.bancoDeSangre.egresosExternos,
        catalogosDependientes: {
            UnidadMedica: unidadMedicaCombo,
            TipoEnvio: tipoEnvioCombo,
            TipoTransporte: tipoTransporteCombo,
        },
        actions: {
            getCatalogDependencies: actions.bancoDeSangre.egresosExternos.getCatalogDependencies,
            getCatalogDependenciesValidation:
                actions.bancoDeSangre.egresosExternos.getCatalogDependenciesValidation,
            getCatalogs: actions.bancoDeSangre.egresosExternos.getCatalogs,
        },
    });

    const columns = useMemo(
        () =>
            EgresosExternosColumns({
                orderColumns: orderColumns,
                onDelete: (egreso) => {
                    setEgresoToDelete(egreso);
                    setShowModalDelete(true);
                },
                onView: (egreso) => {
                    dispatch(
                        actions.bancoDeSangre.egresosExternos.getEgresoExternoByClave(egreso.clave),
                    );
                    setShowModalEgresoDetalle(true);
                },
            }),
        [dispatch, orderColumns],
    );

    const {
        columnOrder,
        setColumnOrder,
        handleManagerDragStart,
        handleManagerDragOver,
        handleDrop,
    } = useColumnManager(columns);

    return (
        <div className="flex h-full flex-col gap-2 p-2">
            <div className="flex flex-row items-center gap-2">
                <Input
                    label="Buscar"
                    name="buscar"
                    placeholder="Ingreso, envía, unidad, comentarios..."
                    onChange={(event: ChangeEvent<HTMLInputElement>) => {
                        setSearch(event.target.value);
                    }}
                    value={search}
                    width={300}
                />
                <Svg
                    className="text-base-700 bg-base-200 rounded-md p-1 hover:cursor-pointer"
                    name="add"
                    size={44}
                    onClick={() => setShowModalEgresoExterno(true)}
                />
            </div>

            <div className="min-h-0 flex-1 rounded-sm bg-white">
                <Table
                    data={response.data.results}
                    columns={columns}
                    customOrder={columnOrder}
                    handleDrop={handleDrop}
                    handleManagerDragOver={handleManagerDragOver}
                    handleManagerDragStart={handleManagerDragStart}
                />
            </div>

            <div className="flex items-center gap-2">
                <Pagination
                    currentPage={info.currentPage}
                    totalPages={Math.max(info.pages, 1)}
                    itemsPerPage={info.pageSize}
                    totalItems={info.count}
                    onPageChange={(page) =>
                        dispatch(actions.bancoDeSangre.egresosExternos.setCurrentPage(page))
                    }
                    onItemsPerPageChange={(pageSize) =>
                        dispatch(actions.bancoDeSangre.egresosExternos.setPageSize(pageSize))
                    }
                />
                <Svg
                    className="text-base-700"
                    name="refresh"
                    tooltip="Refrescar"
                    onClick={() =>
                        searchEgresosExternos({
                            busqueda: search,
                            page: info.currentPage,
                            pageSize: info.pageSize,
                        })
                    }
                />
                {orderColumns.length > 0 && (
                    <ColumnManager
                        columns={columns}
                        columnOrder={columnOrder}
                        onReorder={setColumnOrder}
                        onSaveColumns={(updatedColumns) => {
                            const preferences = toColumnPreferences(updatedColumns);
                            if (preferences.length > 0) {
                                dispatch(
                                    actions.bancoDeSangre.egresosExternos.setUpdatetOrderColumns(
                                        preferences,
                                    ),
                                );
                            }
                        }}
                        onToggleColumn={(column, visible) => {
                            const id = column.vistaColumnaId;
                            if (typeof id === 'number' && Number.isInteger(id)) {
                                dispatch(
                                    actions.bancoDeSangre.egresosExternos.updateOrderColumnsVisibility(
                                        { id, visible },
                                    ),
                                );
                            }
                        }}
                    />
                )}
            </div>
            <ModalConfirmAction
                isOpen={showModalDelete}
                onClose={() => {
                    setShowModalDelete(false);
                    setEgresoToDelete(null);
                }}
                onConfirm={() => {
                    if (egresoToDelete) {
                        dispatch(
                            actions.bancoDeSangre.egresosExternos.deleteEgresoExterno({
                                id: egresoToDelete.egresoExternoId,
                                busqueda: search,
                            }),
                        );
                    }
                    setEgresoToDelete(null);
                }}
                title="Eliminar egreso externo"
                description={`¿Estás seguro de que deseas eliminar el egreso externo ${egresoToDelete?.clave ?? ''}?`}
                confirmText="Eliminar"
                cancelText="Cancelar"
            />
            <ModalEgresoExterno
                isOpen={showModalEgresoExterno || showModalEgresoDetalle}
                onClose={() => {
                    setShowModalEgresoExterno(false);
                    setShowModalEgresoDetalle(false);
                }}
                readOnly={showModalEgresoDetalle}
                egreso={selectedEgreso}
                loading={loadingEgreso}
            />
        </div>
    );
};
