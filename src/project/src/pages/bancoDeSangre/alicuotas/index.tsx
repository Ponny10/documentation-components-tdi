import { formatDateTime } from 'utils/formatDates';
import { useCallback, useEffect, useMemo, useState } from 'react';

import { useDispatch } from 'react-redux';

import { actions } from 'store/slices';
import { requestApi } from 'utils/requestAPI';
import { SelectConBusqueda } from 'components/Select/SelectConBusqueda';
import Button from 'components/Button';
import { Divider } from 'components/Divider';
import { Input } from 'components/Input';
import Modal from 'components/Modal';
import { Pagination } from 'components/Pagination';
import { Svg } from 'components/Svg';
import { Table } from 'components/Table';
import { Text } from 'components/Text';
import type { _Column } from 'models/components/table';
import type { _Option } from 'models/components/select';

const TRAZABILIDAD_BOLSA_STORAGE_KEY = 'almacenBolsaTrazabilidadClave';

type _Alicuota = {
    alicuotaId: number;
    folio: string;
    bolsaOrigen: string;
    alicuotaPadre?: string | null;
    unidadPadre?: string | null;
    componente: string;
    tipoBolsa: string;
    volumen?: number | null;
    fechaCaducidad?: string | null;
    fechaCreo: string;
    usuarioCreo: string;
    estatus: string;
    disponibleTransfusion: boolean;
    motivoCancelacion?: string | null;
    fechaCancelacion?: string | null;
    usuarioCancelo?: string | null;
};

type _AlicuotaSource = {
    tipo: string;
    id: number;
    clave: string;
    descripcion: string;
    componente: string;
    volumen?: number | null;
    fechaCaducidad?: string | null;
};

type _AlicuotaSearchResponse = {
    data: _DataCatalog<_Alicuota>;
};

const initialPagination: _PaginationInfo = {
    count: 0,
    pages: 1,
    currentPage: 1,
    pageSize: 10,
    next: '',
    prev: '',
};

const formatDate = (value?: string | null) => {
    if (!value) return 'Sin registro';
    return new Date(value).toLocaleDateString('es-MX');
};

const formatDecimal = (value?: number | null) => {
    if (value === null || value === undefined) return 'Sin registro';
    return value.toLocaleString('es-MX', {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
    });
};

const safeText = (value?: string | null) => value?.trim() || 'Sin registro';

const toDateInput = (value?: string | null) => {
    if (!value) return '';
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) return '';
    return date.toISOString().slice(0, 10);
};

const isDateAfter = (dateValue?: string | null, limitValue?: string | null) => {
    if (!dateValue || !limitValue) return false;
    const date = new Date(dateValue);
    const limit = new Date(limitValue);
    if (Number.isNaN(date.getTime()) || Number.isNaN(limit.getTime())) return false;
    return date > limit;
};

const getAlicuotaStatusLabel = (row: _Alicuota) => {
    const status = safeText(row.estatus).toLowerCase();

    if (status.includes('cancel')) return 'Cancelada';
    if (status.includes('transfund')) return 'Transfundida';
    if (status.includes('egreso')) return 'Egresada';
    if (row.disponibleTransfusion) return 'Disponible';

    return safeText(row.estatus);
};

const getAlicuotaStatusClass = (status: string) => {
    if (status === 'Cancelada') return 'border-red-200 bg-red-50 text-red-700';
    if (status === 'Transfundida') return 'border-blue-200 bg-blue-50 text-blue-700';
    if (status === 'Egresada') return 'border-amber-200 bg-amber-50 text-amber-700';
    if (status === 'Disponible') return 'border-green-200 bg-green-50 text-green-700';

    return 'border-base-200 bg-base-50 text-base-700';
};

const canModifyAlicuota = (row: _Alicuota) => getAlicuotaStatusLabel(row) === 'Disponible';

const renderStatusBadge = (status: string) => (
    <span
        className={`inline-flex rounded-full border px-3 py-1 text-xs font-semibold ${getAlicuotaStatusClass(
            status,
        )}`}>
        {status}
    </span>
);

export default function AlicuotasPage() {
    const dispatch = useDispatch();
    const [items, setItems] = useState<_Alicuota[]>([]);
    const [sources, setSources] = useState<_AlicuotaSource[]>([]);
    const [search, setSearch] = useState('');
    const [sourceSearch, setSourceSearch] = useState('');
    const [loading, setLoading] = useState(false);
    const [saving, setSaving] = useState(false);
    const [info, setInfo] = useState<_PaginationInfo>(initialPagination);
    const [showCreateModal, setShowCreateModal] = useState(false);
    const [showEditModal, setShowEditModal] = useState(false);
    const [showCancelModal, setShowCancelModal] = useState(false);
    const [selected, setSelected] = useState<_Alicuota | null>(null);
    const [selectedSourceKey, setSelectedSourceKey] = useState('');
    const [volumen, setVolumen] = useState('');
    const [fechaCaducidad, setFechaCaducidad] = useState('');
    const [motivoCancelacion, setMotivoCancelacion] = useState('');

    const showToast = useCallback(
        (message: string, type: 'success' | 'error' | 'warning' = 'error') => {
            dispatch(
                actions.general.setToast({
                    id: Date.now(),
                    message,
                    type,
                }),
            );
        },
        [dispatch],
    );

    const loadItems = useCallback(
        async (page = info.currentPage, pageSize = info.pageSize) => {
            setLoading(true);
            const queryParams = new URLSearchParams({
                page: String(Math.max(page, 1)),
                pageSize: String(pageSize),
            });

            if (search.trim()) queryParams.append('Busqueda', search.trim());

            const response = await requestApi<_AlicuotaSearchResponse>({
                method: 'GET',
                target: `api/Alicuota/Search?${queryParams.toString()}`,
                isLoading: false,
            });

            setLoading(false);

            if (!response.success) {
                setItems([]);
                showToast(response.errors?.[0]?.message ?? 'No fue posible obtener las alícuotas.');
                return;
            }

            const payload = response.data.data;
            setItems(payload.results ?? []);
            setInfo({
                ...payload.info,
                pages: Math.max(payload.info.pages, 1),
            });
        },
        [info.currentPage, info.pageSize, search, showToast],
    );

    const loadSources = useCallback(async () => {
        const queryParams = new URLSearchParams();
        if (sourceSearch.trim()) queryParams.append('busqueda', sourceSearch.trim());

        const response = await requestApi<_AlicuotaSource[]>({
            method: 'GET',
            target: `api/Alicuota/Fuentes?${queryParams.toString()}`,
            isLoading: false,
        });

        if (!response.success) {
            setSources([]);
            showToast(
                response.errors?.[0]?.message ?? 'No fue posible obtener las unidades disponibles.',
            );
            return;
        }

        setSources(response.data ?? []);
    }, [sourceSearch, showToast]);

    useEffect(() => {
        void loadItems(1, info.pageSize);
    }, []);

    useEffect(() => {
        if (showCreateModal) void loadSources();
    }, [showCreateModal, loadSources]);

    const sourceOptions = useMemo<_Option[]>(
        () =>
            sources.map((source) => ({
                label: `${source.clave} - ${source.descripcion}`,
                value: `${source.tipo}:${source.id}`,
            })),
        [sources],
    );

    const selectedSource = useMemo(
        () => sources.find((source) => `${source.tipo}:${source.id}` === selectedSourceKey),
        [selectedSourceKey, sources],
    );

    useEffect(() => {
        if (!showCreateModal || !selectedSource) return;
        setFechaCaducidad(toDateInput(selectedSource.fechaCaducidad));
    }, [selectedSource, showCreateModal]);

    const resetForm = () => {
        setSelected(null);
        setSelectedSourceKey('');
        setSourceSearch('');
        setVolumen('');
        setFechaCaducidad('');
        setMotivoCancelacion('');
    };

    const openCreate = () => {
        resetForm();
        setShowCreateModal(true);
    };

    const openEdit = (row: _Alicuota) => {
        setSelected(row);
        setVolumen(row.volumen?.toString() ?? '');
        setFechaCaducidad(toDateInput(row.fechaCaducidad));
        setShowEditModal(true);
    };

    const openCancel = (row: _Alicuota) => {
        setSelected(row);
        setMotivoCancelacion('');
        setShowCancelModal(true);
    };

    const handleOpenTrazabilidad = (row: _Alicuota) => {
        window.sessionStorage.setItem(TRAZABILIDAD_BOLSA_STORAGE_KEY, row.folio);
        window.dispatchEvent(new Event('almacenBolsaTrazabilidadClaveChanged'));
        dispatch(
            actions.dashboard.tabs.addTab({
                path: 'bancodesangre/trazabilidadbolsas',
                label: 'Trazabilidad de Bolsas',
            }),
        );
        dispatch(actions.dashboard.tabs.setActiveTab('bancodesangre/trazabilidadbolsas'));
    };

    const buildPayload = () => ({
        volumen: volumen.trim() ? Number(volumen) : null,
        fechaCaducidad: fechaCaducidad || null,
    });

    const handleCreate = async () => {
        const source = selectedSource;
        if (!source) {
            showToast('Seleccione una bolsa, fragmentación o alícuota disponible.', 'warning');
            return;
        }

        if (isDateAfter(fechaCaducidad, toDateInput(source.fechaCaducidad))) {
            showToast(
                'La fecha de caducidad de la alicuota no puede ser posterior a la fecha de caducidad de la unidad padre.',
                'warning',
            );
            return;
        }

        setSaving(true);
        const response = await requestApi<_Alicuota>({
            method: 'POST',
            target: 'api/Alicuota',
            data: {
                tipoOrigen: source.tipo,
                origenId: source.id,
                ...buildPayload(),
            },
        });
        setSaving(false);

        if (!response.success) {
            showToast(response.errors?.[0]?.message ?? 'No fue posible generar la alícuota.');
            return;
        }

        showToast('Alícuota generada correctamente.', 'success');
        setShowCreateModal(false);
        resetForm();
        void loadItems(info.currentPage, info.pageSize);
    };

    const handleUpdate = async () => {
        if (!selected) return;

        setSaving(true);
        const response = await requestApi<_Alicuota>({
            method: 'PUT',
            target: `api/Alicuota/${selected.alicuotaId}`,
            data: buildPayload(),
        });
        setSaving(false);

        if (!response.success) {
            showToast(response.errors?.[0]?.message ?? 'No fue posible actualizar la alícuota.');
            return;
        }

        showToast('Alícuota actualizada correctamente.', 'success');
        setShowEditModal(false);
        resetForm();
        void loadItems(info.currentPage, info.pageSize);
    };

    const handleCancel = async () => {
        if (!selected) return;
        if (!motivoCancelacion.trim()) {
            showToast('Indique el motivo de cancelación.', 'warning');
            return;
        }

        setSaving(true);
        const response = await requestApi<_Alicuota>({
            method: 'PUT',
            target: `api/Alicuota/${selected.alicuotaId}/Cancelar`,
            data: { motivoCancelacion: motivoCancelacion.trim() },
        });
        setSaving(false);

        if (!response.success) {
            showToast(response.errors?.[0]?.message ?? 'No fue posible cancelar la alícuota.');
            return;
        }

        showToast('Alícuota cancelada correctamente.', 'success');
        setShowCancelModal(false);
        resetForm();
        void loadItems(info.currentPage, info.pageSize);
    };

    const columns = useMemo<_Column<_Alicuota>[]>(
        () => [
            {
                accessor: 'acciones',
                field: 'acciones',
                header: 'Acciones',
                nombre: 'Acciones',
                render: (row) => (
                    <div className="flex items-center gap-3">
                        {canModifyAlicuota(row) && (
                            <Svg
                                name="pencil"
                                tooltip="Editar alícuota"
                                className="cursor-pointer text-base-700 hover:text-base-900"
                                onClick={() => openEdit(row)}
                            />
                        )}
                        {canModifyAlicuota(row) && (
                            <Svg
                                name="x"
                                tooltip="Cancelar alícuota"
                                className="cursor-pointer text-base-700 hover:text-base-900"
                                onClick={() => openCancel(row)}
                            />
                        )}
                        <Svg
                            name="eye"
                            tooltip="Ver trazabilidad"
                            className="cursor-pointer text-base-700 hover:text-base-900"
                            onClick={() => handleOpenTrazabilidad(row)}
                        />
                    </div>
                ),
            },
            {
                accessor: 'folio',
                field: 'folio',
                header: 'Folio alícuota',
                nombre: 'Folio alícuota',
                render: (row) => safeText(row.folio),
            },
            {
                accessor: 'bolsaOrigen',
                field: 'bolsaOrigen',
                header: 'Bolsa origen',
                nombre: 'Bolsa origen',
                render: (row) => safeText(row.bolsaOrigen),
            },
            {
                accessor: 'alicuotaPadre',
                field: 'alicuotaPadre',
                header: 'Alícuota padre',
                nombre: 'Alícuota padre',
                render: (row) => safeText(row.alicuotaPadre),
            },
            {
                accessor: 'unidadPadre',
                field: 'unidadPadre',
                header: 'Unidad padre',
                nombre: 'Unidad padre',
                render: (row) => safeText(row.unidadPadre),
            },
            {
                accessor: 'componente',
                field: 'componente',
                header: 'Componente',
                nombre: 'Componente',
                render: (row) => safeText(row.componente),
            },
            {
                accessor: 'fechaCreo',
                field: 'fechaCreo',
                header: 'Fecha creación',
                nombre: 'Fecha creación',
                render: (row) => formatDateTime(row.fechaCreo),
            },
            {
                accessor: 'usuarioCreo',
                field: 'usuarioCreo',
                header: 'Usuario creó',
                nombre: 'Usuario creó',
                render: (row) => safeText(row.usuarioCreo),
            },
            {
                accessor: 'estatus',
                field: 'estatus',
                header: 'Estatus',
                nombre: 'Estatus',
                render: (row) => renderStatusBadge(getAlicuotaStatusLabel(row)),
            },
            {
                accessor: 'disponibleTransfusion',
                field: 'disponibleTransfusion',
                header: 'Disponible transfusión',
                nombre: 'Disponible transfusión',
                render: (row) => (row.disponibleTransfusion ? 'Sí' : 'No'),
            },
            {
                accessor: 'volumen',
                field: 'volumen',
                header: 'Volumen',
                nombre: 'Volumen',
                render: (row) => formatDecimal(row.volumen),
            },
            {
                accessor: 'fechaCaducidad',
                field: 'fechaCaducidad',
                header: 'Fecha caducidad',
                nombre: 'Fecha caducidad',
                render: (row) => formatDateTime(row.fechaCaducidad),
            },
            {
                accessor: 'motivoCancelacion',
                field: 'motivoCancelacion',
                header: 'Motivo cancelación',
                nombre: 'Motivo cancelación',
                render: (row) => safeText(row.motivoCancelacion),
            },
            {
                accessor: 'fechaCancelacion',
                field: 'fechaCancelacion',
                header: 'Fecha cancelación',
                nombre: 'Fecha cancelación',
                render: (row) => formatDateTime(row.fechaCancelacion),
            },
            {
                accessor: 'usuarioCancelo',
                field: 'usuarioCancelo',
                header: 'Usuario canceló',
                nombre: 'Usuario canceló',
                render: (row) => safeText(row.usuarioCancelo),
            },
        ],
        [],
    );

    const formFields = (
        <>
            <Input
                name="volumen"
                label="Volumen"
                type="number"
                value={volumen}
                onChange={(event) => setVolumen(event.target.value)}
            />
            <Input
                name="fechaCaducidad"
                label="Fecha caducidad"
                type="date"
                value={fechaCaducidad}
                onChange={(event) => setFechaCaducidad(event.target.value)}
            />
        </>
    );

    return (
        <div className="flex h-full min-h-0 flex-col gap-4 overflow-hidden bg-white p-4">
            <div className="rounded-sm bg-white p-4 shadow">
                <div className="flex flex-col gap-4">
                    <div className="flex flex-col gap-3 md:flex-row md:items-start md:justify-between">
                        <div>
                            <Text
                                type="h2"
                                text="Alícuotas"
                                custom
                                className="text-2xl font-semibold text-base-700"
                            />
                            <p className="mt-1 text-sm text-base-500">
                                Administra alícuotas derivadas de bolsas, fragmentaciones o
                                alícuotas disponibles.
                            </p>
                        </div>
                        <Button text="Agregar alícuota" svgName="add" onClick={openCreate} />
                    </div>
                    <Divider />
                    <div className="grid grid-cols-1 gap-3 md:grid-cols-[1fr_auto] md:items-end">
                        <Input
                            name="search"
                            label="Buscar"
                            placeholder="Folio, bolsa origen, alícuota padre o componente"
                            value={search}
                            onChange={(event) => setSearch(event.target.value)}
                        />
                        <Button text="Buscar" onClick={() => void loadItems(1, info.pageSize)} />
                    </div>
                </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 rounded-sm bg-white px-4 py-3 text-sm text-base-700 shadow">
                <span className="font-semibold">Leyendas:</span>
                {renderStatusBadge('Disponible')}
                {renderStatusBadge('Cancelada')}
                {renderStatusBadge('Transfundida')}
                {renderStatusBadge('Egresada')}
            </div>

            <div className="min-h-0 flex-1 overflow-auto rounded-sm bg-white shadow">
                <Table columns={columns} data={items} loading={loading} defaultWidth="170px" />
            </div>

            <div className="flex flex-wrap items-center gap-2">
                <Pagination
                    currentPage={info.currentPage}
                    totalPages={info.pages}
                    itemsPerPage={info.pageSize}
                    onPageChange={(page) => void loadItems(page, info.pageSize)}
                    onItemsPerPageChange={(pageSize) => void loadItems(1, pageSize)}
                    totalItems={info.count}
                />
                <Svg
                    className="text-base-700"
                    name="refresh"
                    tooltip="Refrescar"
                    onClick={() => void loadItems(info.currentPage, info.pageSize)}
                />
            </div>

            <Modal
                isOpen={showCreateModal}
                onClose={() => setShowCreateModal(false)}
                sizeWidthModal={980}>
                <div className="flex flex-col gap-4 p-4">
                    <Text
                        type="h2"
                        text="Agregar alícuota"
                        custom
                        className="text-center text-2xl font-semibold text-base-700"
                    />
                    <Divider />
                    <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                        <div className="md:col-span-2">
                            <SelectConBusqueda
                                name="source"
                                label="Unidad origen"
                                options={sourceOptions}
                                value={selectedSourceKey}
                                placeholder="Seleccione bolsa, fragmentación o alícuota"
                                onChange={(value) => setSelectedSourceKey(String(value))}
                            />
                        </div>

                        {formFields}
                    </div>
                    {selectedSource && (
                        <div className="rounded-sm border border-base-200 bg-base-50 p-3 text-sm text-base-700">
                            <div>
                                <strong>Origen seleccionado:</strong> {selectedSource.descripcion}
                            </div>
                            <div className="mt-1">
                                <strong>Caducidad origen:</strong>{' '}
                                {formatDate(selectedSource.fechaCaducidad)}
                            </div>
                        </div>
                    )}
                    <div className="flex justify-end gap-3">
                        <Button text="Cancelar" onClick={() => setShowCreateModal(false)} />
                        <Button
                            text="Guardar"
                            onClick={() => void handleCreate()}
                            disabled={saving}
                        />
                    </div>
                </div>
            </Modal>

            <Modal
                isOpen={showEditModal}
                onClose={() => setShowEditModal(false)}
                sizeWidthModal={760}>
                <div className="flex flex-col gap-4 p-4">
                    <Text
                        type="h2"
                        text={`Editar alícuota ${selected?.folio ?? ''}`}
                        custom
                        className="text-center text-2xl font-semibold text-base-700"
                    />
                    <Divider />
                    <div className="grid grid-cols-1 gap-4 md:grid-cols-2">{formFields}</div>
                    <div className="flex justify-end gap-3">
                        <Button text="Cancelar" onClick={() => setShowEditModal(false)} />
                        <Button
                            text="Guardar"
                            onClick={() => void handleUpdate()}
                            disabled={saving}
                        />
                    </div>
                </div>
            </Modal>

            <Modal
                isOpen={showCancelModal}
                onClose={() => setShowCancelModal(false)}
                sizeWidthModal={720}>
                <div className="flex flex-col gap-4 p-4">
                    <Text
                        type="h2"
                        text={`Cancelar alícuota ${selected?.folio ?? ''}`}
                        custom
                        className="text-center text-2xl font-semibold text-base-700"
                    />
                    <Divider />
                    <Input
                        name="motivoCancelacion"
                        label="Motivo de cancelación"
                        value={motivoCancelacion}
                        onChange={(event) => setMotivoCancelacion(event.target.value)}
                    />
                    <div className="flex justify-end gap-3">
                        <Button text="Cerrar" onClick={() => setShowCancelModal(false)} />
                        <Button
                            text="Cancelar alícuota"
                            onClick={() => void handleCancel()}
                            disabled={saving}
                        />
                    </div>
                </div>
            </Modal>
        </div>
    );
}
