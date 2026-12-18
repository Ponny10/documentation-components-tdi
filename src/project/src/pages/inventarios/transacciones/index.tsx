import { formatDateTime } from 'utils/formatDates';
import { useCallback, useEffect, useMemo, useState } from 'react';

import { useDispatch } from 'react-redux';
import Button from 'components/Button';
import ColumnManager from 'components/ColumnManager';
import { toColumnPreferences } from 'utils/mappers/baseCatalogs';
import { Divider } from 'components/Divider';
import { Input } from 'components/Input';
import Modal from 'components/Modal';
import { Pagination } from 'components/Pagination';
import { SelectConBusqueda } from 'components/Select/SelectConBusqueda';
import { Svg } from 'components/Svg';
import { Table } from 'components/Table';
import { Text } from 'components/Text';
import type {
    _OrderColumns,
    _OrderColumnsRequest,
} from 'models/administracion/catalogos/baseCatalog';
import type { _Column } from 'models/components/table';
import type {
    _Transaccion,
    _TransaccionCreate,
    _TransaccionDetalleCreate,
    _TransaccionSearchResponse,
} from 'models/inventarios/transacciones';
import { actions } from 'store/slices';
import { useColumnManager } from 'src/utils/hooks/useColumnManager';
import { requestApi } from 'utils/requestAPI';

type _Option = {
    entrada?: boolean;
    label: string;
    value: string | number;
};

const TRANSACCIONES_COLUMNS_STORAGE_KEY = 'inventarios.transacciones.orderColumns';

const defaultOrderColumns: _OrderColumns[] = [
    {
        vistaId: 0,
        vistaColumnaId: 1,
        field: 'transaccionId',
        nombre: 'Folio',
        visible: true,
        orden: 1,
    },
    { vistaId: 0, vistaColumnaId: 2, field: 'fechaCreo', nombre: 'Fecha', visible: true, orden: 2 },
    {
        vistaId: 0,
        vistaColumnaId: 3,
        field: 'tipoMovimiento',
        nombre: 'Tipo movimiento',
        visible: true,
        orden: 3,
    },
    {
        vistaId: 0,
        vistaColumnaId: 4,
        field: 'entrada',
        nombre: 'Naturaleza',
        visible: true,
        orden: 4,
    },
    {
        vistaId: 0,
        vistaColumnaId: 5,
        field: 'aplicado',
        nombre: 'Aplicado',
        visible: true,
        orden: 5,
    },
    {
        vistaId: 0,
        vistaColumnaId: 6,
        field: 'totalDetalles',
        nombre: 'Detalles',
        visible: true,
        orden: 6,
    },
    {
        vistaId: 0,
        vistaColumnaId: 7,
        field: 'totalCantidad',
        nombre: 'Cantidad total',
        visible: true,
        orden: 7,
    },
    {
        vistaId: 0,
        vistaColumnaId: 8,
        field: 'detalles',
        nombre: 'Detalle',
        visible: true,
        orden: 8,
    },
    {
        vistaId: 0,
        vistaColumnaId: 9,
        field: 'comentario',
        nombre: 'Comentario',
        visible: true,
        orden: 9,
    },
    {
        vistaId: 0,
        vistaColumnaId: 10,
        field: 'usuarioCreo',
        nombre: 'Usuario',
        visible: true,
        orden: 10,
    },
    {
        vistaId: 0,
        vistaColumnaId: 11,
        field: 'acciones',
        nombre: 'Acciones',
        visible: true,
        orden: 11,
    },
];

const emptyDetalle = (): _TransaccionDetalleCreate => ({
    articuloFk: '',
    almacenFk: '',
    lote: '',
    cantidad: 1,
    caducidad: '',
});

const initialForm: _TransaccionCreate = {
    tipoMovimientoFk: '',
    aplicado: true,
    comentario: '',
    detalles: [emptyDetalle()],
};

const getInitialOrderColumns = () => {
    const storedColumns = localStorage.getItem(TRANSACCIONES_COLUMNS_STORAGE_KEY);
    if (!storedColumns) return defaultOrderColumns;

    try {
        const parsedColumns = JSON.parse(storedColumns) as _OrderColumns[];
        const mergedColumns = defaultOrderColumns.map((defaultColumn) => {
            const storedColumn = parsedColumns.find(
                (column) => column.vistaColumnaId === defaultColumn.vistaColumnaId,
            );
            return storedColumn ? { ...defaultColumn, ...storedColumn } : defaultColumn;
        });

        return mergedColumns.sort((a, b) => a.orden - b.orden);
    } catch {
        return defaultOrderColumns;
    }
};

const persistOrderColumns = (columns: _OrderColumns[]) => {
    localStorage.setItem(TRANSACCIONES_COLUMNS_STORAGE_KEY, JSON.stringify(columns));
};

export default function TransaccionesPage() {
    const dispatch = useDispatch();
    const [transacciones, setTransacciones] = useState<_Transaccion[]>([]);
    const [info, setInfo] = useState<_PaginationInfo>({
        count: 0,
        pages: 1,
        currentPage: 1,
        pageSize: 10,
        next: '',
        prev: '',
    });
    const [busqueda, setBusqueda] = useState('');
    const [fechaInicio, setFechaInicio] = useState('');
    const [fechaFin, setFechaFin] = useState('');
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [selectedTransaccion, setSelectedTransaccion] = useState<_Transaccion | null>(null);
    const [form, setForm] = useState<_TransaccionCreate>(initialForm);
    const [tiposMovimiento, setTiposMovimiento] = useState<_Option[]>([]);
    const [articulos, setArticulos] = useState<_Option[]>([]);
    const [almacenes, setAlmacenes] = useState<_Option[]>([]);
    const [orderColumns, setOrderColumns] = useState<_OrderColumns[]>(getInitialOrderColumns);

    const tipoMovimientoSeleccionado = tiposMovimiento.find(
        (tipo) => Number(tipo.value) === Number(form.tipoMovimientoFk),
    );
    const esSalida = tipoMovimientoSeleccionado?.entrada === false;

    const renderCell = useCallback((field: string, row: _Transaccion) => {
        if (field === 'fechaCreo') return formatDateTime(row.fechaCreo);
        if (field === 'entrada') return row.entrada ? 'Entrada' : 'Salida';
        if (field === 'aplicado') return row.aplicado ? 'Si' : 'No';
        if (field === 'detalles') {
            return (
                <div className="flex flex-col gap-1">
                    {row.detalles.slice(0, 3).map((detalle) => (
                        <span key={detalle.transaccionDetalleId}>
                            {detalle.clave} - {detalle.articulo} ({detalle.cantidad})
                        </span>
                    ))}
                    {row.detalles.length > 3 && (
                        <span className="text-base-500">
                            +{row.detalles.length - 3} detalle(s) mas
                        </span>
                    )}
                </div>
            );
        }
        if (field === 'acciones') {
            return (
                <Svg
                    name="eye"
                    size={22}
                    fill="#80414a"
                    hoverFill="#bf626b"
                    className="cursor-pointer"
                    onClick={() => setSelectedTransaccion(row)}
                />
            );
        }

        return String((row as any)[field] ?? '');
    }, []);

    const columns = useMemo<_Column<_Transaccion>[]>(
        () =>
            [...orderColumns]
                .sort((a, b) => a.orden - b.orden)
                .map((column) => ({
                    accessor: column.field,
                    field: column.field,
                    header: column.nombre,
                    nombre: column.nombre,
                    orden: column.orden,
                    sortable: column.field !== 'acciones' && column.field !== 'detalles',
                    visible: column.visible,
                    vistaColumnaId: column.vistaColumnaId,
                    vistaId: column.vistaId,
                    width:
                        column.field === 'detalles'
                            ? '360px'
                            : column.field === 'comentario'
                              ? '240px'
                              : column.field === 'acciones'
                                ? '90px'
                                : undefined,
                    render: (row: _Transaccion) => renderCell(column.field, row),
                })),
        [orderColumns, renderCell],
    );

    const {
        columnOrder,
        setColumnOrder,
        handleDrop,
        handleManagerDragOver,
        handleManagerDragStart,
    } = useColumnManager(columns);

    const loadTransacciones = useCallback(
        async (page = info.currentPage, pageSize = info.pageSize) => {
            const params = new URLSearchParams({
                page: String(page),
                pageSize: String(pageSize),
            });

            if (busqueda.trim()) params.append('Busqueda', busqueda.trim());
            if (fechaInicio) params.append('FechaInicio', fechaInicio);
            if (fechaFin) params.append('FechaFin', fechaFin);

            const response = await requestApi<_TransaccionSearchResponse>({
                method: 'GET',
                target: `api/Transacciones/Search?${params.toString()}`,
            });

            if (response.success) {
                const payload = response.data.data;
                setTransacciones(payload.results ?? []);
                setInfo({
                    ...payload.info,
                    pages: Math.max(payload.info.pages, 1),
                });
            }
        },
        [busqueda, fechaFin, fechaInicio, info.currentPage, info.pageSize],
    );

    const loadCombos = useCallback(async () => {
        const [tiposResponse, articulosResponse, almacenesResponse] = await Promise.all([
            requestApi<_ItemCatalog[]>({ method: 'GET', target: 'api/TipoMovimiento/Combo' }),
            requestApi<_ItemCatalog[]>({ method: 'GET', target: 'api/ArticulosInsumo/Combo' }),
            requestApi<_ItemCatalog[]>({ method: 'GET', target: 'api/Almacen/Combo' }),
        ]);

        if (tiposResponse.success)
            setTiposMovimiento(
                tiposResponse.data.map((item) => ({
                    entrada: item.fk === 1,
                    label: item.descripcion,
                    value: item.id,
                })),
            );
        if (articulosResponse.success)
            setArticulos(
                articulosResponse.data.map((item) => ({ label: item.descripcion, value: item.id })),
            );
        if (almacenesResponse.success)
            setAlmacenes(
                almacenesResponse.data.map((item) => ({ label: item.descripcion, value: item.id })),
            );
    }, []);

    useEffect(() => {
        loadCombos();
    }, [loadCombos]);

    useEffect(() => {
        loadTransacciones(1, info.pageSize);
    }, [busqueda, fechaInicio, fechaFin]);

    useEffect(() => {
        loadTransacciones(info.currentPage, info.pageSize);
    }, []);

    const updateOrderColumnsVisibility = ({ id, visible }: { id: number; visible: boolean }) => {
        setOrderColumns((current) => {
            const updatedColumns = current.map((column) =>
                column.vistaColumnaId === id ? { ...column, visible } : column,
            );
            persistOrderColumns(updatedColumns);
            return updatedColumns;
        });

        return { type: 'transacciones/updateOrderColumnsVisibility' };
    };

    const seUpdatetOrderColumns = (params: _OrderColumnsRequest[]) => {
        setOrderColumns((current) => {
            const updatedColumns = current
                .map((column) => {
                    const updatedColumn = params.find(
                        (param) => param.vistaColumnaId === column.vistaColumnaId,
                    );
                    return updatedColumn
                        ? {
                              ...column,
                              orden: updatedColumn.orden,
                              visible: updatedColumn.visible,
                          }
                        : column;
                })
                .sort((a, b) => a.orden - b.orden);

            persistOrderColumns(updatedColumns);
            return updatedColumns;
        });

        return { type: 'transacciones/setUpdatetOrderColumns' };
    };

    const updateDetalle = (
        index: number,
        field: keyof _TransaccionDetalleCreate,
        value: string | number | null,
    ) => {
        setForm((current) => ({
            ...current,
            detalles: current.detalles.map((detalle, detalleIndex) =>
                detalleIndex === index ? { ...detalle, [field]: value } : detalle,
            ),
        }));
    };

    const addDetalle = () => {
        setForm((current) => ({ ...current, detalles: [...current.detalles, emptyDetalle()] }));
    };

    const removeDetalle = (index: number) => {
        setForm((current) => ({
            ...current,
            detalles:
                current.detalles.length === 1
                    ? current.detalles
                    : current.detalles.filter((_, detalleIndex) => detalleIndex !== index),
        }));
    };

    const openModal = () => {
        setForm(initialForm);
        setIsModalOpen(true);
    };

    const submit = async () => {
        const payload = {
            ...form,
            tipoMovimientoFk: Number(form.tipoMovimientoFk),
            detalles: form.detalles.map((detalle) => ({
                articuloFk: Number(detalle.articuloFk),
                almacenFk: esSalida ? null : detalle.almacenFk ? Number(detalle.almacenFk) : null,
                lote: esSalida ? null : detalle.lote || null,
                cantidad: Number(detalle.cantidad),
                caducidad: esSalida ? null : detalle.caducidad || null,
            })),
        };

        const response = await requestApi({
            method: 'POST',
            target: 'api/Transacciones',
            data: payload,
            textLoading: 'Guardando transaccion.',
        });

        if (response.success) {
            setIsModalOpen(false);
            await loadTransacciones(1, info.pageSize);
            return;
        }

        dispatch(
            actions.general.setToast({
                id: Date.now(),
                message: response.errors?.[0]?.message ?? 'No fue posible guardar la transaccion.',
                type: 'error',
            }),
        );
    };

    return (
        <div className="flex flex-col h-full p-4 gap-4">
            <div className="flex flex-col gap-3 bg-white rounded-sm shadow p-4">
                <div className="flex items-center justify-between">
                    <Text
                        type="h2"
                        text="Transacciones"
                        custom
                        className="text-2xl text-base-700 font-semibold"
                    />
                    <Button text="Agregar transacción" svgName="add" onClick={openModal} />
                </div>
                <Divider />
                <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
                    <Input
                        label="Búsqueda"
                        placeholder="Folio, tipo, articulo, lote..."
                        value={busqueda}
                        onChange={(event) => setBusqueda(event.target.value)}
                    />
                    <Input
                        label="Fecha inicio"
                        type="date"
                        value={fechaInicio}
                        onChange={(event) => setFechaInicio(event.target.value)}
                    />
                    <Input
                        label="Fecha fin"
                        type="date"
                        value={fechaFin}
                        onChange={(event) => setFechaFin(event.target.value)}
                    />
                    <div className="flex items-end">
                        <Button
                            text="Limpiar filtros"
                            typeButton="outline"
                            onClick={() => {
                                setBusqueda('');
                                setFechaInicio('');
                                setFechaFin('');
                            }}
                        />
                    </div>
                </div>
            </div>

            <div className="flex-1 min-h-0 bg-white rounded-sm shadow">
                <Table
                    data={transacciones}
                    columns={columns}
                    customOrder={columnOrder}
                    defaultWidth="140px"
                    handleDrop={handleDrop}
                    handleManagerDragOver={handleManagerDragOver}
                    handleManagerDragStart={handleManagerDragStart}
                />
            </div>

            <div className="flex justify-end gap-3">
                <Pagination
                    totalItems={info.count}
                    currentPage={info.currentPage}
                    totalPages={Math.max(info.pages, 1)}
                    itemsPerPage={info.pageSize}
                    onPageChange={(page) => loadTransacciones(page, info.pageSize)}
                    onItemsPerPageChange={(pageSize) => loadTransacciones(1, pageSize)}
                />
                <Svg
                    className="text-base-700"
                    name="refresh"
                    tooltip="Refrescar"
                    onClick={() => loadTransacciones(info.currentPage, info.pageSize)}
                />
                <ColumnManager
                    columns={columns}
                    columnOrder={columnOrder}
                    onReorder={setColumnOrder}
                    onSaveColumns={(updatedColumns) => {
                        const preferences = toColumnPreferences(updatedColumns);
                        if (preferences.length > 0) {
                            seUpdatetOrderColumns(preferences);
                        }
                    }}
                    onToggleColumn={(column, visible) => {
                        const id = column.vistaColumnaId;
                        if (typeof id === 'number' && Number.isInteger(id)) {
                            updateOrderColumnsVisibility({ id, visible });
                        }
                    }}
                />
            </div>

            <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} sizeWidthModal={1100}>
                <div className="flex flex-col gap-4 max-h-[80vh] overflow-y-auto pr-2">
                    <Text
                        type="h2"
                        text="Agregar transacción"
                        custom
                        className="text-center text-2xl font-semibold text-base-700"
                    />
                    <Divider />
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                        <SelectConBusqueda
                            label="Tipo movimiento"
                            name="tipoMovimientoFk"
                            options={tiposMovimiento}
                            value={form.tipoMovimientoFk}
                            onChange={(value) =>
                                setForm((current) => ({
                                    ...current,
                                    detalles: [emptyDetalle()],
                                    tipoMovimientoFk: Number(value),
                                }))
                            }
                            placeholder="Seleccione un tipo"
                        />
                        <Input
                            label="Comentario"
                            value={form.comentario}
                            onChange={(event) =>
                                setForm((current) => ({
                                    ...current,
                                    comentario: event.target.value,
                                }))
                            }
                        />
                    </div>

                    <div className="flex items-center justify-between">
                        <Text
                            text="Detalles"
                            custom
                            className="text-lg font-semibold text-base-700"
                        />
                        <Button text="Agregar detalle" svgName="add" onClick={addDetalle} />
                    </div>

                    <div className="flex flex-col gap-3">
                        {form.detalles.map((detalle, index) => (
                            <div
                                key={index}
                                className={`grid grid-cols-1 ${esSalida ? 'md:grid-cols-3' : 'md:grid-cols-6'} gap-3 border border-base-200 rounded-sm p-3`}>
                                <SelectConBusqueda
                                    label="Artículo"
                                    name={`articulo-${index}`}
                                    options={articulos}
                                    value={detalle.articuloFk}
                                    onChange={(value) =>
                                        updateDetalle(index, 'articuloFk', Number(value))
                                    }
                                    placeholder="Seleccione"
                                />
                                {!esSalida && (
                                    <>
                                        <SelectConBusqueda
                                            label="Almácen"
                                            name={`almacen-${index}`}
                                            options={almacenes}
                                            value={detalle.almacenFk ?? ''}
                                            onChange={(value) =>
                                                updateDetalle(
                                                    index,
                                                    'almacenFk',
                                                    value ? Number(value) : '',
                                                )
                                            }
                                            placeholder="Seleccione"
                                        />
                                        <Input
                                            label="Lote"
                                            value={detalle.lote}
                                            onChange={(event) =>
                                                updateDetalle(index, 'lote', event.target.value)
                                            }
                                        />
                                    </>
                                )}
                                <Input
                                    label="Cantidad"
                                    type="number"
                                    min={1}
                                    value={detalle.cantidad}
                                    onFocus={(event) => event.target.select()}
                                    onChange={(event) =>
                                        updateDetalle(index, 'cantidad', Number(event.target.value))
                                    }
                                />
                                {!esSalida && (
                                    <Input
                                        label="Caducidad"
                                        type="date"
                                        value={detalle.caducidad}
                                        onChange={(event) =>
                                            updateDetalle(index, 'caducidad', event.target.value)
                                        }
                                    />
                                )}
                                <div className="flex items-end">
                                    <Button
                                        text="Quitar"
                                        typeButton="outline"
                                        disabled={form.detalles.length === 1}
                                        onClick={() => removeDetalle(index)}
                                    />
                                </div>
                            </div>
                        ))}
                    </div>

                    {esSalida && (
                        <Text custom className="text-sm text-base-600">
                            La salida toma automaticamente los lotes disponibles, usando primero los
                            de caducidad mas cercana.
                        </Text>
                    )}

                    <div className="flex justify-end gap-3 pt-2">
                        <Button
                            text="Cancelar"
                            typeButton="outline"
                            onClick={() => setIsModalOpen(false)}
                        />
                        <Button text="Guardar" onClick={submit} />
                    </div>
                </div>
            </Modal>

            <Modal
                isOpen={!!selectedTransaccion}
                onClose={() => setSelectedTransaccion(null)}
                sizeWidthModal={900}>
                <div className="flex flex-col gap-4 max-h-[80vh] overflow-y-auto pr-2">
                    <Text
                        type="h2"
                        text={`Detalles de transacción ${selectedTransaccion?.transaccionId ?? ''}`}
                        custom
                        className="text-center text-2xl font-semibold text-base-700"
                    />
                    <Divider />
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-base-700">
                        <Text custom>{`Tipo: ${selectedTransaccion?.tipoMovimiento ?? ''}`}</Text>
                        <Text
                            custom>{`Naturaleza: ${selectedTransaccion?.entrada ? 'Entrada' : 'Salida'}`}</Text>
                        <Text
                            custom>{`Fecha: ${formatDateTime(selectedTransaccion?.fechaCreo)}`}</Text>
                    </div>
                    <div className="overflow-auto border border-base-200 rounded-sm">
                        <table className="table-auto w-full text-xs text-left text-base-850">
                            <thead className="text-xs text-base-900 bg-base-100">
                                <tr>
                                    <th className="p-3 border-r border-base-200">Clave</th>
                                    <th className="p-3 border-r border-base-200">Artículo</th>
                                    <th className="p-3 border-r border-base-200">Almácen</th>
                                    <th className="p-3 border-r border-base-200">Lote</th>
                                    <th className="p-3 border-r border-base-200">Cantidad</th>
                                    <th className="p-3">Caducidad</th>
                                </tr>
                            </thead>
                            <tbody>
                                {selectedTransaccion?.detalles.map((detalle) => (
                                    <tr
                                        key={detalle.transaccionDetalleId}
                                        className="border-b border-base-200">
                                        <td className="p-3 border-r border-base-200">
                                            {detalle.clave}
                                        </td>
                                        <td className="p-3 border-r border-base-200">
                                            {detalle.articulo}
                                        </td>
                                        <td className="p-3 border-r border-base-200">
                                            {detalle.almacen ?? ''}
                                        </td>
                                        <td className="p-3 border-r border-base-200">
                                            {detalle.lote ?? ''}
                                        </td>
                                        <td className="p-3 border-r border-base-200 text-right">
                                            {detalle.cantidad}
                                        </td>
                                        <td className="p-3">{formatDateTime(detalle.caducidad)}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                    <div className="flex justify-end">
                        <Button
                            text="Cerrar"
                            typeButton="outline"
                            onClick={() => setSelectedTransaccion(null)}
                        />
                    </div>
                </div>
            </Modal>
        </div>
    );
}
