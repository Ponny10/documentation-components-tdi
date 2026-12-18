import { formatDateTime } from 'utils/formatDates';
import { useCallback, useEffect, useMemo, useState } from 'react';

import { useDispatch } from 'react-redux';
import Button from 'components/Button';
import Checkbox from 'components/CheckBox';
import ColumnManager from 'components/ColumnManager';
import { toColumnPreferences } from 'utils/mappers/baseCatalogs';
import { Divider } from 'components/Divider';
import { Input } from 'components/Input';
import Modal from 'components/Modal';
import { Pagination } from 'components/Pagination';
import { SelectConBusqueda } from 'components/Select/SelectConBusqueda';
import { Svg } from 'components/Svg';
import { Text } from 'components/Text';
import type { _Column } from 'models/components/table';
import type { _OrderColumns, _OrderColumnsRequest } from 'models/administracion/catalogos/baseCatalog';
import type {
    _BajaMermaRequest,
    _Existencia,
    _ExistenciaSearchResponse,
} from 'models/inventarios/existencias';
import { actions } from 'store/slices';
import { useColumnManager } from 'src/utils/hooks/useColumnManager';
import { requestApi } from 'utils/requestAPI';

const EXISTENCIAS_COLUMNS_STORAGE_KEY = 'inventarios.existencias.orderColumns';

type _Option = {
    label: string;
    value: string | number;
};

const defaultOrderColumns: _OrderColumns[] = [
    { vistaId: 0, vistaColumnaId: 1, field: 'lote', nombre: 'Número de lote', visible: true, orden: 1 },
    { vistaId: 0, vistaColumnaId: 2, field: 'cantidad', nombre: 'Cantidad', visible: true, orden: 2 },
    {
        vistaId: 0,
        vistaColumnaId: 3,
        field: 'usosRestantes',
        nombre: 'Usos restantes',
        visible: true,
        orden: 3,
    },
    {
        vistaId: 0,
        vistaColumnaId: 4,
        field: 'caducidad',
        nombre: 'Fecha de caducidad',
        visible: true,
        orden: 4,
    },
    { vistaId: 0, vistaColumnaId: 5, field: 'articuloId', nombre: 'ID del artículo', visible: true, orden: 5 },
    { vistaId: 0, vistaColumnaId: 6, field: 'articulo', nombre: 'Artículo', visible: true, orden: 6 },
    { vistaId: 0, vistaColumnaId: 7, field: 'almacenId', nombre: 'ID del almacén', visible: true, orden: 7 },
    { vistaId: 0, vistaColumnaId: 8, field: 'almacen', nombre: 'Almacén', visible: true, orden: 8 },
    {
        vistaId: 0,
        vistaColumnaId: 9,
        field: 'usuarioAlta',
        nombre: 'Usuario Alta',
        visible: true,
        orden: 9,
    },
    {
        vistaId: 0,
        vistaColumnaId: 10,
        field: 'fechaAlta',
        nombre: 'Fecha Alta',
        visible: true,
        orden: 10,
    },
    {
        vistaId: 0,
        vistaColumnaId: 11,
        field: 'usuarioModifico',
        nombre: 'Usuario Modifico',
        visible: true,
        orden: 11,
    },
    {
        vistaId: 0,
        vistaColumnaId: 12,
        field: 'fechaModifico',
        nombre: 'Fecha Modifico',
        visible: true,
        orden: 12,
    },
    { vistaId: 0, vistaColumnaId: 13, field: 'acciones', nombre: 'Acciones', visible: true, orden: 13 },
];

const getInitialOrderColumns = () => {
    const storedColumns = localStorage.getItem(EXISTENCIAS_COLUMNS_STORAGE_KEY);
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
    localStorage.setItem(EXISTENCIAS_COLUMNS_STORAGE_KEY, JSON.stringify(columns));
};

const getRowClass = (existencia: _Existencia) => {
    if (existencia.estaCaduco) return 'bg-red-500 text-white hover:bg-red-600';
    if (existencia.bajoMinimo) return 'bg-yellow-300 text-base-900 hover:bg-yellow-400';
    return 'bg-white text-base-700 hover:bg-base-50';
};

export default function ExistenciasPage() {
    const dispatch = useDispatch();
    const [existencias, setExistencias] = useState<_Existencia[]>([]);
    const [existenciaMerma, setExistenciaMerma] = useState<_Existencia | null>(null);
    const [busqueda, setBusqueda] = useState('');
    const [almacenId, setAlmacenId] = useState<number | ''>('');
    const [mostrarExistenciaCero, setMostrarExistenciaCero] = useState(false);
    const [almacenes, setAlmacenes] = useState<_Option[]>([]);
    const [info, setInfo] = useState<_PaginationInfo>({
        count: 0,
        pages: 1,
        currentPage: 1,
        pageSize: 10,
        next: '',
        prev: '',
    });
    const [orderColumns, setOrderColumns] = useState<_OrderColumns[]>(getInitialOrderColumns);

    const columns = useMemo<_Column<_Existencia>[]>(
        () =>
            [...orderColumns]
                .sort((a, b) => a.orden - b.orden)
                .map((column) => ({
                    accessor: column.field,
                    field: column.field,
                    header: column.nombre,
                    nombre: column.nombre,
                    orden: column.orden,
                    visible: column.visible,
                    vistaColumnaId: column.vistaColumnaId,
                    vistaId: column.vistaId,
                    render: (existencia: _Existencia) => renderCell(column.field, existencia),
                })),
        [orderColumns],
    );

    const {
        columnOrder,
        setColumnOrder,
        handleDrop,
        handleManagerDragOver,
        handleManagerDragStart,
    } = useColumnManager(columns);

    const loadExistencias = useCallback(
        async (page = info.currentPage, pageSize = info.pageSize) => {
            const params = new URLSearchParams({
                page: String(page),
                pageSize: String(pageSize),
            });

            if (busqueda.trim()) params.append('Busqueda', busqueda.trim());
            if (almacenId) params.append('AlmacenId', String(almacenId));
            if (mostrarExistenciaCero) params.append('MostrarExistenciaCero', 'true');

            const response = await requestApi<_ExistenciaSearchResponse>({
                method: 'GET',
                target: `api/Existencias/Search?${params.toString()}`,
            });

            if (response.success) {
                const payload = response.data.data;
                setExistencias(payload.results ?? []);
                setInfo({
                    ...payload.info,
                    pages: Math.max(payload.info.pages, 1),
                });
            }
        },
        [almacenId, busqueda, info.currentPage, info.pageSize, mostrarExistenciaCero],
    );

    const loadAlmacenes = useCallback(async () => {
        const response = await requestApi<_ItemCatalog[]>({ method: 'GET', target: 'api/Almacen/Combo' });

        if (response.success) {
            setAlmacenes(
                response.data.map((item) => ({
                    label: item.descripcion,
                    value: item.id,
                })),
            );
        }
    }, []);

    useEffect(() => {
        loadAlmacenes();
    }, [loadAlmacenes]);

    useEffect(() => {
        loadExistencias(1, info.pageSize);
    }, [almacenId, busqueda, mostrarExistenciaCero]);

    useEffect(() => {
        loadExistencias(info.currentPage, info.pageSize);
    }, []);

    const updateOrderColumnsVisibility = ({ id, visible }: { id: number; visible: boolean }) => {
        setOrderColumns((current) => {
            const updatedColumns = current.map((column) =>
                column.vistaColumnaId === id ? { ...column, visible } : column,
            );
            persistOrderColumns(updatedColumns);
            return updatedColumns;
        });

        return { type: 'existencias/updateOrderColumnsVisibility' };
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

        return { type: 'existencias/setUpdatetOrderColumns' };
    };

    const visibleColumns = columnOrder
        .map((index) => columns[index])
        .filter((column) => column && column.visible !== false);

    const requestBajaMerma = (existencia: _Existencia) => {
        if (!existencia.estaCaduco) {
            dispatch(
                actions.general.setToast({
                    id: Date.now(),
                    message: 'El lote aún no está caduco.',
                    type: 'warning',
                }),
            );
            return;
        }

        if (existencia.cantidad <= 0) {
            dispatch(
                actions.general.setToast({
                    id: Date.now(),
                    message: 'El lote seleccionado no tiene existencia disponible para merma.',
                    type: 'warning',
                }),
            );
            return;
        }

        setExistenciaMerma(existencia);
    };

    const confirmBajaMerma = async () => {
        if (!existenciaMerma) return;

        const payload: _BajaMermaRequest = {
            lote: existenciaMerma.lote,
            articuloId: existenciaMerma.articuloId,
            almacenId: existenciaMerma.almacenId,
            caducidad: existenciaMerma.caducidad,
        };

        const response = await requestApi({
            method: 'POST',
            target: 'api/Existencias/BajaMerma',
            data: payload,
            textLoading: 'Registrando baja por merma.',
        });

        if (response.success) {
            setExistenciaMerma(null);
            await loadExistencias(info.currentPage, info.pageSize);
            return;
        }

        dispatch(
            actions.general.setToast({
                id: Date.now(),
                message:
                    response.errors?.[0]?.message ??
                    'No fue posible registrar la baja de merma.',
                type: 'error',
            }),
        );
    };

    function renderCell(field: string, existencia: _Existencia) {
        const textRightClass = field === 'cantidad' || field === 'usosRestantes' ? 'text-right' : '';

        if (field === 'acciones') {
            return (
                <Svg
                    name="x"
                    size={24}
                    fill={existencia.estaCaduco ? '#ffffff' : '#80414a'}
                    hoverFill={existencia.estaCaduco ? '#f8d7da' : '#bf626b'}
                    className="cursor-pointer"
                    onClick={() => requestBajaMerma(existencia)}
                />
            );
        }

        if (field === 'caducidad') return formatDateTime(existencia.caducidad);
        if (field === 'fechaAlta') return formatDateTime(existencia.fechaAlta);
        if (field === 'fechaModifico') return formatDateTime(existencia.fechaModifico);

        return <span className={textRightClass}>{String((existencia as any)[field] ?? '')}</span>;
    }

    return (
        <div className="flex flex-col h-full p-4 gap-4">
            <div className="flex flex-col gap-3 bg-white rounded-sm shadow p-4">
                <div className="flex items-center justify-between">
                    <Text
                        type="h2"
                        text="Existencias"
                        custom
                        className="text-2xl text-base-700 font-semibold"
                    />
                    <Button
                        text="Actualizar"
                        svgName="refresh"
                        onClick={() => loadExistencias(info.currentPage, info.pageSize)}
                    />
                </div>
                <Divider />
                <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
                    <Input
                        label="Buscar"
                        placeholder="Lote, artículo, almacén, usuario..."
                        value={busqueda}
                        onChange={(event) => setBusqueda(event.target.value)} name={''}                    />
                    <SelectConBusqueda
                        label="Almacén"
                        name="existencias-almacen"
                        options={almacenes}
                        placeholder="Todos los almacenes"
                        value={almacenId}
                        onChange={(value) => setAlmacenId(value ? Number(value) : '')}
                    />
                    <div className="flex items-end">
                        <Checkbox
                            label="Mostrar existencia 0"
                            name="mostrarExistenciaCero"
                            checked={mostrarExistenciaCero}
                            onChange={setMostrarExistenciaCero}
                        />
                    </div>
                    <div className="flex items-end">
                        <Button
                            text="Limpiar"
                            typeButton="outline"
                            onClick={() => {
                                setBusqueda('');
                                setAlmacenId('');
                                setMostrarExistenciaCero(false);
                            }}
                        />
                    </div>
                </div>
            </div>

            <div className="flex-1 min-h-0 bg-white rounded-sm shadow overflow-auto">
                <table className="table-auto w-full text-xs text-left text-base-850">
                    <thead className="text-xs text-base-900 bg-base-100 sticky top-0 z-1">
                        <tr>
                            {visibleColumns.map((column, index) => (
                                <th
                                    key={column.accessor?.toString() ?? index}
                                    draggable
                                    onDragStart={() => handleManagerDragStart(index)}
                                    onDragOver={(event) => handleManagerDragOver(index, event)}
                                    onDrop={handleDrop}
                                    className="p-3 border-r border-base-200 last:border-r-0 whitespace-nowrap">
                                    {column.header}
                                </th>
                            ))}
                        </tr>
                    </thead>
                    <tbody>
                        {existencias.length === 0 && (
                            <tr>
                                <td className="p-4 text-center text-base-700" colSpan={Math.max(visibleColumns.length, 1)}>
                                    No hay datos disponibles.
                                </td>
                            </tr>
                        )}
                        {existencias.map((existencia, index) => (
                            <tr
                                key={`${existencia.articuloId}-${existencia.almacenId ?? 'sin'}-${existencia.lote ?? 'sin'}-${existencia.caducidad ?? 'sin'}-${index}`}
                                className={`${getRowClass(existencia)} border-b border-base-200 transition-colors duration-150`}>
                                {visibleColumns.map((column, columnIndex) => (
                                    <td
                                        key={`${column.accessor?.toString() ?? columnIndex}-${index}`}
                                        className="p-3 border-r border-base-200 last:border-r-0 whitespace-nowrap">
                                        {column.render
                                            ? column.render(existencia)
                                            : column.accessor
                                              ? (existencia as any)[column.accessor]
                                              : null}
                                    </td>
                                ))}
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            <div className="flex flex-col md:flex-row items-center justify-between gap-3">
                <div className="flex items-center gap-6 text-sm text-base-700">
                    <div className="flex items-center gap-2">
                        <span>Caducos</span>
                        <span className="inline-block w-8 h-8 rounded-sm bg-red-500" />
                    </div>
                    <div className="flex items-center gap-2">
                        <span>Bajo cantidad mínima</span>
                        <span className="inline-block w-8 h-8 rounded-sm bg-yellow-300 border border-yellow-500" />
                    </div>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                    <Pagination
                        currentPage={info.currentPage}
                        totalPages={Math.max(info.pages, 1)}
                        itemsPerPage={info.pageSize}
                        onPageChange={(page) => loadExistencias(page, info.pageSize)}
                        onItemsPerPageChange={(pageSize) => loadExistencias(1, pageSize)}
                        totalItems={0}
                    />
                    <Svg
                        className="text-base-700"
                        name="refresh"
                        tooltip="Refrescar"
                        onClick={() => loadExistencias(info.currentPage, info.pageSize)}
                    />
                </div>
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

            <Modal
                isOpen={!!existenciaMerma}
                onClose={() => setExistenciaMerma(null)}
                sizeWidthModal={520}>
                <div className="flex flex-col gap-4">
                    <Text
                        type="h2"
                        text="Confirmar baja de merma"
                        custom
                        className="text-center text-xl font-semibold text-base-700"
                    />
                    <Divider />
                    <Text custom className="text-base-700 text-center">
                        {`Desea dar de baja como merma el lote ${existenciaMerma?.lote ?? 'SIN LOTE'}?`}
                    </Text>
                    <div className="flex justify-end gap-3">
                        <Button
                            text="Cancelar"
                            typeButton="outline"
                            onClick={() => setExistenciaMerma(null)}
                        />
                        <Button text="Confirmar" onClick={confirmBajaMerma} />
                    </div>
                </div>
            </Modal>
        </div>
    );
}
