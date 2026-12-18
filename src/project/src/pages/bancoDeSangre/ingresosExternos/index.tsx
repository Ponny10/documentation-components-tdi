import { useEffect, useMemo, useState, type ChangeEvent } from 'react';

import { useDispatch, useSelector } from 'react-redux';

import { actions, type RootState } from 'store/slices';
import { getIngresosExternosColumns } from './IngresosExternosColumns';
import { Input } from 'components/Input';
import { ModalIngresoExterno } from './ModalIngresoExterno';
import { ModalIngresoExternoVisualizar } from './ModalIngresoExternoVisualizar';
import { Pagination } from 'components/Pagination';
import { Svg } from 'components/Svg';
import { Table } from 'components/Table';
import { toColumnPreferences } from 'utils/mappers/baseCatalogs';
import { useColumnManager } from 'utils/hooks/useColumnManager';
import ColumnManager from 'components/ColumnManager';
import type { AppDispatch } from 'store/index';

export default function IngresosExternosPage() {
    const dispatch = useDispatch<AppDispatch>();
    const state = useSelector((root: RootState) => root.bancoDeSangre.ingresosExternos);
    const [search, setSearch] = useState('');
    const [modalIngresoExterno, setModalIngresoExterno] = useState(false);
    const [modalVisualizar, setModalVisualizar] = useState(false);

    const info = state.response.data.info;

    useEffect(() => {
        const timeout = window.setTimeout(
            () =>
                dispatch(
                    actions.bancoDeSangre.ingresosExternos.search({
                        busqueda: search,
                        page: info.currentPage,
                        pageSize: info.pageSize,
                    }),
                ),
            300,
        );
        return () => window.clearTimeout(timeout);
    }, [dispatch, info.currentPage, info.pageSize, search]);

    useEffect(() => {
        if (modalIngresoExterno || !state.lastMutation) return;
        dispatch(actions.bancoDeSangre.ingresosExternos.clearMutation());
    }, [dispatch, modalIngresoExterno, state.lastMutation]);

    useEffect(() => {
        if (!modalIngresoExterno) return;

        return () => {
            dispatch(actions.bancoDeSangre.ingresosExternos.clearIngresoExternoManual());
        };
    }, [dispatch, modalIngresoExterno]);

    useEffect(() => {
        if (!modalVisualizar) return;

        return () => {
            dispatch(actions.bancoDeSangre.ingresosExternos.clearIngresoExternoVisualizar());
        };
    }, [dispatch, modalVisualizar]);

    const columns = useMemo(
        () =>
            getIngresosExternosColumns({
                onView: ({ ingresoExternoId }) => {
                    setModalVisualizar(true);
                    dispatch(
                        actions.bancoDeSangre.ingresosExternos.getIngresoExternoVisualizar(
                            ingresoExternoId,
                        ),
                    );
                },
                orderColumns: state.orderColumns,
            }),
        [dispatch, state.orderColumns],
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
                        dispatch(actions.bancoDeSangre.ingresosExternos.setCurrentPage(1));
                    }}
                    value={search}
                    width={300}
                />
                <Svg
                    className="text-base-700 bg-base-200 rounded-md p-1 hover:cursor-pointer"
                    name="add"
                    size={44}
                    onClick={() => {
                        if (!state.loading.guardar) setModalIngresoExterno(true);
                    }}
                />
            </div>

            <div className="min-h-0 flex-1 rounded-sm bg-white">
                <Table
                    data={state.response.data.results}
                    columns={columns}
                    customOrder={columnOrder}
                    handleDrop={handleDrop}
                    handleManagerDragOver={handleManagerDragOver}
                    handleManagerDragStart={handleManagerDragStart}
                />
            </div>

            <div className="flex gap-2">
                <Pagination
                    currentPage={info.currentPage}
                    totalPages={Math.max(info.pages, 1)}
                    itemsPerPage={info.pageSize}
                    totalItems={info.count}
                    onPageChange={(page) =>
                        dispatch(actions.bancoDeSangre.ingresosExternos.setCurrentPage(page))
                    }
                    onItemsPerPageChange={(pageSize) =>
                        dispatch(actions.bancoDeSangre.ingresosExternos.setPageSize(pageSize))
                    }
                />
                <Svg
                    className="text-base-700"
                    name="refresh"
                    tooltip="Refrescar"
                    onClick={() =>
                        dispatch(
                            actions.bancoDeSangre.ingresosExternos.search({
                                busqueda: search,
                                page: info.currentPage,
                                pageSize: info.pageSize,
                            }),
                        )
                    }
                />
                {state.orderColumns.length > 0 && (
                    <ColumnManager
                        columns={columns}
                        columnOrder={columnOrder}
                        onReorder={setColumnOrder}
                        onSaveColumns={(updatedColumns) => {
                            const preferences = toColumnPreferences(updatedColumns);
                            if (preferences.length > 0) {
                                dispatch(
                                    actions.bancoDeSangre.ingresosExternos.setUpdatetOrderColumns(
                                        preferences,
                                    ),
                                );
                            }
                        }}
                        onToggleColumn={(column, visible) => {
                            const id = column.vistaColumnaId;
                            if (typeof id === 'number' && Number.isInteger(id)) {
                                dispatch(
                                    actions.bancoDeSangre.ingresosExternos.updateOrderColumnsVisibility(
                                        { id, visible },
                                    ),
                                );
                            }
                        }}
                    />
                )}
            </div>

            <ModalIngresoExterno
                isOpen={modalIngresoExterno}
                onClose={() => setModalIngresoExterno(false)}
            />
            <ModalIngresoExternoVisualizar
                isOpen={modalVisualizar}
                onClose={() => setModalVisualizar(false)}
            />
        </div>
    );
}
