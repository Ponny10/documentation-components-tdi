import { formatDateTime } from 'utils/formatDates';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';

import { requestApi } from 'src/utils/requestAPI';
import { useColumnManager } from 'src/utils/hooks/useColumnManager';
import ColumnManager from 'components/ColumnManager';
import { toColumnPreferences } from 'utils/mappers/baseCatalogs';
import { Input } from 'components/Input';
import { Svg } from 'components/Svg';
import { Pagination } from 'components/Pagination';
import { Table } from 'components/Table';
import type { _Column } from 'models/components/table';
import type {
    _OrderColumns,
    _OrderColumnsRequest,
    _OrderColumnsResponse,
} from 'models/administracion/catalogos/baseCatalog';

type _FragmentacionRow = {
    fragmentacionId: number;
    bolsa?: string | null;
    componente: string;
    volumen: number;
    anticoagulante: string;
    almacen: boolean;
    externo: boolean;
    puestoSangrado: boolean;
    estatusFragmentacion: string;
    fechaCaducidad: string;
    procedimiento?: string | null;
    tipoFragmentacion: string;
    clave?: string | null;
    usuarioCreo?: string;
    fechaCreo?: string;
    usuarioModifico?: string;
    fechaModifico?: string;
};

type _FragmentacionSearchResponse = {
    data: {
        info: _PaginationInfo;
        results: _FragmentacionRow[];
    };
    metadata?: {
        vista?: {
            id: number;
            nombre: string;
        };
    };
};

const fallbackOrderColumns: _OrderColumns[] = [
    {
        vistaId: 137,
        vistaColumnaId: 0,
        field: 'fragmentacionId',
        nombre: 'FragmentacionId',
        visible: true,
        orden: 1,
    },
    { vistaId: 137, vistaColumnaId: 0, field: 'clave', nombre: 'Clave', visible: true, orden: 2 },
    { vistaId: 137, vistaColumnaId: 0, field: 'bolsa', nombre: 'Bolsa', visible: true, orden: 3 },
    {
        vistaId: 137,
        vistaColumnaId: 0,
        field: 'componente',
        nombre: 'Componente',
        visible: true,
        orden: 4,
    },
    {
        vistaId: 137,
        vistaColumnaId: 0,
        field: 'volumen',
        nombre: 'Volumen',
        visible: true,
        orden: 5,
    },
    {
        vistaId: 137,
        vistaColumnaId: 0,
        field: 'anticoagulante',
        nombre: 'Anticoagulante',
        visible: true,
        orden: 6,
    },
    {
        vistaId: 137,
        vistaColumnaId: 0,
        field: 'estatusFragmentacion',
        nombre: 'Estatus Fragmentación',
        visible: true,
        orden: 7,
    },
    {
        vistaId: 137,
        vistaColumnaId: 0,
        field: 'tipoFragmentacion',
        nombre: 'Tipo Fragmentación',
        visible: true,
        orden: 8,
    },
    {
        vistaId: 137,
        vistaColumnaId: 0,
        field: 'fechaCaducidad',
        nombre: 'Fecha Caducidad',
        visible: true,
        orden: 9,
    },
    {
        vistaId: 137,
        vistaColumnaId: 0,
        field: 'almacen',
        nombre: 'Almacen',
        visible: true,
        orden: 10,
    },
    {
        vistaId: 137,
        vistaColumnaId: 0,
        field: 'externo',
        nombre: 'Externo',
        visible: true,
        orden: 11,
    },
    {
        vistaId: 137,
        vistaColumnaId: 0,
        field: 'puestoSangrado',
        nombre: 'PuestoSangrado',
        visible: true,
        orden: 12,
    },
];

const formatBoolean = (value?: boolean | null) => (value ? 'Si' : 'No');

export default function FragmentacionesPage() {
    const [results, setResults] = useState<_FragmentacionRow[]>([]);
    const [search, setSearch] = useState('');
    const [info, setInfo] = useState<_PaginationInfo>({
        count: 0,
        pages: 1,
        currentPage: 1,
        pageSize: 10,
        next: '',
        prev: '',
    });
    const [orderColumns, setOrderColumns] = useState<_OrderColumns[]>(fallbackOrderColumns);
    const [vistaId, setVistaId] = useState<number | null>(null);

    const renderCell = useCallback((field: string, row: _FragmentacionRow) => {
        switch (field) {
            case 'fragmentacionId':
                return row.fragmentacionId;
            case 'fechaCaducidad':
            case 'fechaCreo':
            case 'fechaModifico':
                return formatDateTime(row[field as keyof _FragmentacionRow] as string | undefined);
            case 'almacen':
            case 'externo':
            case 'puestoSangrado':
                return formatBoolean(row[field as keyof _FragmentacionRow] as boolean | undefined);
            case 'acciones':
                return <div className="flex gap-2"></div>;
            default:
                return (row[field as keyof _FragmentacionRow] ?? '') as React.ReactNode;
        }
    }, []);

    const columns = useMemo<_Column<_FragmentacionRow>[]>(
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
                    render: (row: _FragmentacionRow) => renderCell(column.field, row),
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

    const preferencesRequestIdRef = useRef(0);

    const toCamelCase = (value: string) => value.charAt(0).toLowerCase() + value.slice(1);

    const loadPreferences = useCallback(async (nextVistaId: number) => {
        const requestId = ++preferencesRequestIdRef.current;

        const response = await requestApi<_OrderColumnsResponse[]>({
            method: 'GET',
            target: `api/VistaColumnaByUsuario/Vista/${nextVistaId}/Preferences`,
        });

        if (requestId !== preferencesRequestIdRef.current) return;

        if (response.success && response.data.length > 0) {
            setOrderColumns(
                response.data.map((column) => ({
                    ...column,
                    field: toCamelCase(column.nombre), // key real para acceder al row
                    nombre: column.field, // texto a mostrar en el header
                })),
            );
        }
    }, []);
    const requestIdRef = useRef(0);

    const loadFragmentaciones = useCallback(
        async (page: number, pageSize: number) => {
            const requestId = ++requestIdRef.current;

            const queryParams = new URLSearchParams({
                page: String(page),
                pageSize: String(pageSize),
            });

            if (search.trim()) queryParams.append('Busqueda', search.trim());

            const response = await requestApi<_FragmentacionSearchResponse>({
                method: 'GET',
                target: `api/Fragmentacion/Search?${queryParams.toString()}`,
            });

            // Si mientras esperábamos se disparó otra carga más nueva, descartamos esta respuesta
            if (requestId !== requestIdRef.current) return;

            if (!response.success) return;

            const payload = response.data.data;
            setResults(payload.results ?? []);
            setInfo({
                ...payload.info,
                pages: Math.max(payload.info.pages, 1),
            });

            const nextVistaId = response.data.metadata?.vista?.id ?? null;
            if (nextVistaId && nextVistaId !== vistaId) {
                setVistaId(nextVistaId);
                void loadPreferences(nextVistaId);
            }
        },
        [loadPreferences, search, vistaId],
    );

    // Carga inicial — una sola vez
    useEffect(() => {
        void loadFragmentaciones(info.currentPage, info.pageSize);
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    const previousSearchRef = useRef(search);

    useEffect(() => {
        if (previousSearchRef.current === search) {
            return; // no cambió de verdad, sea o no la primera invocación
        }
        previousSearchRef.current = search;

        setInfo((current) => ({ ...current, currentPage: 1 }));
        void loadFragmentaciones(1, info.pageSize);
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [search]);

    const handlePageChange = (page: number) => {
        setInfo((current) => ({ ...current, currentPage: page }));
        void loadFragmentaciones(page, info.pageSize);
    };

    const handleItemsPerPageChange = (pageSize: number) => {
        setInfo((current) => ({ ...current, pageSize, currentPage: 1 }));
        void loadFragmentaciones(1, pageSize);
    };

    const updateOrderColumnsVisibility = ({ id, visible }: { id: number; visible: boolean }) => {
        setOrderColumns((current) =>
            current.map((column) =>
                column.vistaColumnaId === id ? { ...column, visible } : column,
            ),
        );
        return { type: 'fragmentaciones/updateOrderColumnsVisibility' };
    };

    const seUpdatetOrderColumns = async (params: _OrderColumnsRequest[]) => {
        setOrderColumns((current) =>
            current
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
                .sort((a, b) => a.orden - b.orden),
        );

        if (vistaId && params.length > 0) {
            await requestApi({
                method: 'POST',
                target: `api/VistaColumnaByUsuario/Vista/${vistaId}/Preferences`,
                data: params,
            });
        }

        return { type: 'fragmentaciones/setUpdatetOrderColumns' };
    };

    return (
        <div className="flex flex-col h-full relative bg-white">
            <div className="flex items-end justify-between gap-3">
                <div className="w-full max-w-md">
                    <Input
                        label="Buscar"
                        placeholder="Realizar busqueda..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        name={''}
                    />
                </div>
            </div>
            <div className="flex-1 overflow-auto mt-3">
                <Table
                    columns={columns}
                    customOrder={columnOrder}
                    data={results}
                    handleManagerDragStart={handleManagerDragStart}
                    handleDrop={handleDrop}
                    handleManagerDragOver={handleManagerDragOver}
                />
            </div>
            <div className="flex flex-row min-h-7 gap-2">
                <Pagination
                    currentPage={info.currentPage}
                    totalPages={info.pages}
                    itemsPerPage={info.pageSize}
                    totalItems={info.count}
                    onPageChange={handlePageChange}
                    onItemsPerPageChange={handleItemsPerPageChange}
                    itemsPerPageOptions={[10, 20, 50, 100]}
                />
                <Svg
                    className="text-base-700"
                    name="refresh"
                    tooltip="Refrescar"
                    onClick={() => loadFragmentaciones(info.currentPage, info.pageSize)}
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
        </div>
    );
}
