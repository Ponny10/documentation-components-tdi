import { formatDateTime } from 'utils/formatDates';
import { useCallback, useEffect, useMemo, useState } from 'react';

import { useDispatch } from 'react-redux';

import { actions } from 'store/slices';
import { requestApi } from 'utils/requestAPI';
import { SelectConBusqueda } from 'components/Select/SelectConBusqueda';
import Button from 'components/Button';
import { Svg } from 'components/Svg';
import { Divider } from 'components/Divider';
import { Input } from 'components/Input';
import Modal from 'components/Modal';
import { Pagination } from 'components/Pagination';
import { Table } from 'components/Table';
import { Text } from 'components/Text';
import type { _Column } from 'models/components/table';
import type {
    _Pool,
    _PoolAvailableFragmentacion,
    _PoolDetalleForm,
    _PoolForm,
    _PoolSearchResponse,
} from 'models/bancoDeSangre/poolDeComponentes';

type _Option = {
    label: string;
    value: string | number;
};

const emptyDetalle = (): _PoolDetalleForm => ({
    fragmentacionFk: 0,
    unidad: '',
    componente: '',
    volumen: '',
    donador: '',
    grupoSanguineo: '',
    grupoRh: '',
    fechaExtraccion: '',
    fechaCaducidad: '',
    reactivo: '',
});

const emptyForm = (): _PoolForm => ({
    componenteFk: '',
    grupoSanguineoFk: '',
    grupoRhFk: '',
    fechaExtraccion: '',
    fechaCaducidad: '',
    usarFechaMinimaVencimiento: true,
    detalles: [],
});

const formatDate = (value?: string | null) => {
    if (!value) return '';
    return new Date(value).toLocaleDateString('es-MX');
};

const toDateInputValue = (value?: string | null) => {
    if (!value) return '';
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) return '';
    return date.toISOString().slice(0, 10);
};

export default function PoolDeComponentesPage() {
    const dispatch = useDispatch();

    const [items, setItems] = useState<_Pool[]>([]);
    const [info, setInfo] = useState<_PaginationInfo>({
        count: 0,
        pages: 1,
        currentPage: 1,
        pageSize: 10,
        next: '',
        prev: '',
    });
    const [search, setSearch] = useState('');
    const [showFormModal, setShowFormModal] = useState(false);
    const [showDetailModal, setShowDetailModal] = useState(false);
    const [readOnly, setReadOnly] = useState(false);
    const [selected, setSelected] = useState<_Pool | null>(null);
    const [editingIndex, setEditingIndex] = useState<number | null>(null);
    const [form, setForm] = useState<_PoolForm>(emptyForm);
    const [detailForm, setDetailForm] = useState<_PoolDetalleForm>(emptyDetalle);
    const [componentOptions, setComponentOptions] = useState<_Option[]>([]);
    const [grupoOptions, setGrupoOptions] = useState<_Option[]>([]);
    const [rhOptions, setRhOptions] = useState<_Option[]>([]);
    const [availableFragmentaciones, setAvailableFragmentaciones] = useState<
        _PoolAvailableFragmentacion[]
    >([]);

    const loadItems = useCallback(
        async (page = 1, pageSize = info.pageSize) => {
            const params = new URLSearchParams({
                page: String(page),
                pageSize: String(pageSize),
            });

            if (search.trim()) {
                params.append('Busqueda', search.trim());
            }

            const response = await requestApi<_PoolSearchResponse>({
                method: 'GET',
                target: `api/Pool/Search?${params.toString()}`,
            });

            if (!response.success) return;

            setItems(response.data.data.results ?? []);
            setInfo({
                ...response.data.data.info,
                pages: Math.max(response.data.data.info.pages, 1),
            });
        },
        [info.pageSize, search],
    );

    const loadCombos = useCallback(async () => {
        const [componentResponse, grupoResponse, rhResponse] = await Promise.all([
            requestApi<_ItemCatalog[]>({ method: 'GET', target: 'api/Componente/Combo' }),
            requestApi<_ItemCatalog[]>({ method: 'GET', target: 'api/GrupoSanguineo/Combo' }),
            requestApi<_ItemCatalog[]>({ method: 'GET', target: 'api/GrupoRh/Combo' }),
        ]);

        if (componentResponse.success) {
            setComponentOptions(
                componentResponse.data.map((item) => ({
                    label: item.descripcion,
                    value: item.id,
                })),
            );
        }

        if (grupoResponse.success) {
            setGrupoOptions(
                grupoResponse.data.map((item) => ({
                    label: item.descripcion,
                    value: item.id,
                })),
            );
        }

        if (rhResponse.success) {
            setRhOptions(
                rhResponse.data.map((item) => ({
                    label: item.descripcion,
                    value: item.id,
                })),
            );
        }
    }, []);

    const loadAvailableFragmentaciones = useCallback(
        async (extraSearch = '') => {
            const params = new URLSearchParams();

            if (form.componenteFk) {
                params.append('componenteFk', String(form.componenteFk));
            }
            if (form.grupoSanguineoFk) {
                params.append('grupoSanguineoFk', String(form.grupoSanguineoFk));
            }
            if (form.grupoRhFk) {
                params.append('grupoRhFk', String(form.grupoRhFk));
            }
            if (extraSearch.trim()) {
                params.append('busqueda', extraSearch.trim());
            }

            const response = await requestApi<_PoolAvailableFragmentacion[]>({
                method: 'GET',
                target: `api/Pool/FragmentacionesDisponibles${params.size > 0 ? `?${params.toString()}` : ''}`,
            });

            if (response.success) {
                setAvailableFragmentaciones(response.data);
            }
        },
        [form.componenteFk, form.grupoRhFk, form.grupoSanguineoFk],
    );

    useEffect(() => {
        void loadCombos();
    }, [loadCombos]);

    useEffect(() => {
        void loadItems(1, info.pageSize);
    }, [loadItems, search]);

    const selectedFragmentacionIds = useMemo(
        () =>
            new Set(
                form.detalles
                    .filter((_, index) => index !== editingIndex)
                    .map((detail) => detail.fragmentacionFk),
            ),
        [editingIndex, form.detalles],
    );

    const availableOptions = useMemo<_Option[]>(
        () =>
            availableFragmentaciones
                .filter((item) => !selectedFragmentacionIds.has(item.fragmentacionFk))
                .map((item) => ({
                    label: item.descripcion,
                    value: item.fragmentacionFk,
                })),
        [availableFragmentaciones, selectedFragmentacionIds],
    );

    const summary = useMemo(() => {
        const volumenPerdido = form.detalles.reduce(
            (acc, detail) => acc + Number(detail.volumen || 0),
            0,
        );
        return {
            bolsas: form.detalles.length,
            volumenPerdido,
        };
    }, [form.detalles]);

    useEffect(() => {
        if (!form.usarFechaMinimaVencimiento) return;

        const minDate = form.detalles
            .map((detail) => detail.fechaCaducidad)
            .filter(Boolean)
            .sort()[0];

        const fechaCaducidad = toDateInputValue(minDate);
        setForm((current) =>
            current.fechaCaducidad === fechaCaducidad
                ? current
                : { ...current, fechaCaducidad },
        );
    }, [form.detalles, form.usarFechaMinimaVencimiento]);

    const mapToForm = (item: _Pool): _PoolForm => ({
        componenteFk: item.componenteFk,
        grupoSanguineoFk: item.grupoSanguineoFk ?? '',
        grupoRhFk: item.grupoRhFk ?? '',
        fechaExtraccion: toDateInputValue(item.fechaExtraccion),
        fechaCaducidad: toDateInputValue(item.fechaCaducidad),
        usarFechaMinimaVencimiento:
            !!item.fechaCaducidad &&
            item.detalles
                .map((detail) => detail.fechaCaducidad)
                .filter(Boolean)
                .sort()[0] === item.fechaCaducidad,
        detalles: item.detalles.map((detail) => ({
            fragmentacionFk: detail.fragmentacionFk,
            unidad: detail.unidad,
            componente: detail.componente,
            volumen: String(detail.volumen),
            donador: detail.donador,
            grupoSanguineo: detail.grupoSanguineo ?? '',
            grupoRh: detail.grupoRh ?? '',
            fechaExtraccion: detail.fechaExtraccion ?? '',
            fechaCaducidad: detail.fechaCaducidad ?? '',
            reactivo: '',
        })),
    });

    const openCreate = async () => {
        setSelected(null);
        setReadOnly(false);
        setForm(emptyForm());
        setShowFormModal(true);
    };

    const openView = async (item: _Pool) => {
        const response = await requestApi<_Pool>({
            method: 'GET',
            target: `api/Pool/${item.poolId}`,
        });

        if (!response.success) {
            dispatch(
                actions.general.setToast({
                    id: Date.now(),
                    message: response.errors?.[0]?.message ?? 'No fue posible cargar el pool.',
                    type: 'error',
                }),
            );
            return;
        }

        setSelected(response.data);
        setReadOnly(true);
        setForm(mapToForm(response.data));
        setShowFormModal(true);
    };

    const openEdit = async (item: _Pool) => {
        const response = await requestApi<_Pool>({
            method: 'GET',
            target: `api/Pool/${item.poolId}`,
        });

        if (!response.success) {
            dispatch(
                actions.general.setToast({
                    id: Date.now(),
                    message: response.errors?.[0]?.message ?? 'No fue posible cargar el pool.',
                    type: 'error',
                }),
            );
            return;
        }

        setSelected(response.data);
        setReadOnly(false);
        setForm(mapToForm(response.data));
        setShowFormModal(true);
    };

    const openDetailModal = async (index?: number) => {
        if (!form.componenteFk) {
            dispatch(
                actions.general.setToast({
                    id: Date.now(),
                    message: 'Debe seleccionar el componente antes de agregar unidades.',
                    type: 'warning',
                }),
            );
            return;
        }

        await loadAvailableFragmentaciones();

        if (typeof index === 'number') {
            setEditingIndex(index);
            setDetailForm(form.detalles[index]);
        } else {
            setEditingIndex(null);
            setDetailForm(emptyDetalle());
        }

        setShowDetailModal(true);
    };

    const selectFragmentacion = (value: string | number | boolean) => {
        const found = availableFragmentaciones.find(
            (item) => item.fragmentacionFk === Number(value),
        );

        if (!found) return;

        setDetailForm({
            fragmentacionFk: found.fragmentacionFk,
            unidad: found.unidad,
            componente: found.componente,
            volumen: String(found.volumen),
            donador: found.donador,
            grupoSanguineo: found.grupoSanguineo ?? '',
            grupoRh: found.grupoRh ?? '',
            fechaExtraccion: found.fechaExtraccion ?? '',
            fechaCaducidad: found.fechaCaducidad ?? '',
            reactivo: found.reactivo ?? '',
        });
    };

    const saveDetail = () => {
        if (!detailForm.fragmentacionFk) {
            dispatch(
                actions.general.setToast({
                    id: Date.now(),
                    message: 'Debe seleccionar una unidad disponible.',
                    type: 'warning',
                }),
            );
            return;
        }

        if (Number(detailForm.volumen) <= 0) {
            dispatch(
                actions.general.setToast({
                    id: Date.now(),
                    message: 'El volumen debe ser mayor a cero.',
                    type: 'warning',
                }),
            );
            return;
        }

        if (editingIndex === null) {
            setForm((current) => ({
                ...current,
                detalles: [...current.detalles, detailForm],
            }));
        } else {
            setForm((current) => ({
                ...current,
                detalles: current.detalles.map((detail, index) =>
                    index === editingIndex ? detailForm : detail,
                ),
            }));
        }

        setEditingIndex(null);
        setDetailForm(emptyDetalle());
        setShowDetailModal(false);
    };

    const removeDetail = (fragmentacionFk: number) => {
        setForm((current) => ({
            ...current,
            detalles: current.detalles.filter(
                (detail) => detail.fragmentacionFk !== fragmentacionFk,
            ),
        }));
    };

    const submit = async () => {
        const payload = {
            componenteFk: Number(form.componenteFk),
            grupoSanguineoFk: form.grupoSanguineoFk ? Number(form.grupoSanguineoFk) : null,
            grupoRhFk: form.grupoRhFk ? Number(form.grupoRhFk) : null,
            fechaExtraccion: form.fechaExtraccion || null,
            fechaCaducidad: form.fechaCaducidad || null,
            usarFechaMinimaVencimiento: form.usarFechaMinimaVencimiento,
            detalles: form.detalles.map((detail) => ({
                fragmentacionFk: detail.fragmentacionFk,
                volumen: Number(detail.volumen),
            })),
        };

        const response = selected
            ? await requestApi({
                  method: 'PUT',
                  target: `api/Pool/${selected.poolId}`,
                  data: payload,
              })
            : await requestApi({
                  method: 'POST',
                  target: 'api/Pool',
                  data: payload,
              });

        if (!response.success) {
            dispatch(
                actions.general.setToast({
                    id: Date.now(),
                    message: response.errors?.[0]?.message ?? 'No fue posible guardar el pool.',
                    type: 'error',
                }),
            );
            return;
        }

        dispatch(
            actions.general.setToast({
                id: Date.now(),
                message: selected
                    ? 'Pool actualizado correctamente.'
                    : 'Pool guardado correctamente.',
                type: 'success',
            }),
        );

        setShowFormModal(false);
        setSelected(null);
        setForm(emptyForm());
        await loadItems(info.currentPage, info.pageSize);
    };

    const columns = useMemo<_Column<_Pool>[]>(
        () => [
            {
                accessor: 'clave',
                field: 'clave',
                header: 'Pool',
                nombre: 'Pool',
                sortable: true,
                render: (row) => row.clave,
            },
            {
                accessor: 'claveBolsa',
                field: 'claveBolsa',
                header: 'Bolsa generada',
                nombre: 'Bolsa generada',
                sortable: true,
                render: (row) => row.claveBolsa,
            },
            {
                accessor: 'componente',
                field: 'componente',
                header: 'Componente',
                nombre: 'Componente',
                sortable: false,
                render: (row) => row.componente,
            },
            {
                accessor: 'grupoSanguineo',
                field: 'grupoSanguineo',
                header: 'Grupo',
                nombre: 'Grupo',
                sortable: false,
                render: (row) => row.grupoSanguineo ?? '',
            },
            {
                accessor: 'grupoRh',
                field: 'grupoRh',
                header: 'RH',
                nombre: 'RH',
                sortable: false,
                render: (row) => row.grupoRh ?? '',
            },
            {
                accessor: 'fechaExtraccion',
                field: 'fechaExtraccion',
                header: 'Fecha de extracción',
                nombre: 'Fecha extracción',
                sortable: true,
                render: (row) => formatDateTime(row.fechaExtraccion),
            },
            {
                accessor: 'fechaCaducidad',
                field: 'fechaCaducidad',
                header: 'Fecha de caducidad',
                nombre: 'Fecha de caducidad',
                sortable: true,
                render: (row) => formatDateTime(row.fechaCaducidad),
            },
            {
                accessor: 'totalBolsas',
                field: 'totalBolsas',
                header: 'Bolsas',
                nombre: 'Bolsas',
                sortable: false,
                render: (row) => String(row.totalBolsas),
            },
            {
                accessor: 'acciones',
                field: 'acciones',
                header: 'Acciones',
                nombre: 'Acciones',
                sortable: false,
                width: '220px',
                render: (row) => (
                    <div className="flex gap-2">
                        <Button
                            text="Visualizar"
                            typeButton="outline"
                            className="min-w-24"
                            onClick={() => void openView(row)}
                        />
                        <Button
                            text="Editar"
                            typeButton="outline"
                            className="min-w-20"
                            onClick={() => void openEdit(row)}
                        />
                    </div>
                ),
            },
        ],
        [],
    );

    const detailColumns = useMemo<_Column<_PoolDetalleForm>[]>(
        () => [
            {
                accessor: 'unidad',
                field: 'unidad',
                header: 'Unidad',
                nombre: 'Unidad',
                render: (row) => row.unidad,
            },
            {
                accessor: 'componente',
                field: 'componente',
                header: 'Componente',
                nombre: 'Componente',
                render: (row) => row.componente,
            },
            {
                accessor: 'volumen',
                field: 'volumen',
                header: 'Volumen',
                nombre: 'Volumen',
                render: (row) => row.volumen,
            },
            {
                accessor: 'grupoSanguineo',
                field: 'grupoSanguineo',
                header: 'Grupo sanguíneo',
                nombre: 'Grupo sanguíneo',
                render: (row) => row.grupoSanguineo ?? '',
            },
            {
                accessor: 'grupoRh',
                field: 'grupoRh',
                header: 'Grupo RH',
                nombre: 'Grupo RH',
                render: (row) => row.grupoRh ?? '',
            },
            {
                accessor: 'fechaExtraccion',
                field: 'fechaExtraccion',
                header: 'Fecha extracción',
                nombre: 'Fecha extracción',
                render: (row) => formatDateTime(row.fechaExtraccion),
            },
            {
                accessor: 'fechaCaducidad',
                field: 'fechaCaducidad',
                header: 'Fecha caducidad',
                nombre: 'Fecha caducidad',
                render: (row) => formatDateTime(row.fechaCaducidad),
            },
            {
                accessor: 'acciones',
                field: 'acciones',
                header: 'Eliminar',
                nombre: 'Eliminar',
                width: '120px',
                render: (row) =>
                    readOnly ? null : (
                        <Button
                            text="Quitar"
                            typeButton="outline"
                            className="min-w-20"
                            onClick={() => removeDetail(row.fragmentacionFk)}
                        />
                    ),
            },
        ],
        [readOnly],
    );

    return (
        <div className="flex flex-col h-full p-4 gap-4">
            <div className="flex flex-col gap-3 bg-white rounded-sm shadow p-4">
                <div className="flex items-center justify-between">
                    <Text
                        type="h2"
                        text="Pool de Componentes"
                        custom
                        className="text-2xl text-base-700 font-semibold"
                    />
                    <Button text="Agregar pool" svgName="add" onClick={() => void openCreate()} />
                </div>
                <Divider />
                <Input
                    label="Buscar"
                    placeholder="Pool, bolsa, componente..."
                    value={search}
                    onChange={(event) => setSearch(event.target.value)}
                    name={''}
                />
            </div>

            <div className="flex-1 min-h-0 bg-white rounded-sm shadow">
                <Table data={items} columns={columns} defaultWidth="170px" />
            </div>

            <div className="flex justify-end gap-2">
                <Pagination
                    currentPage={info.currentPage}
                    totalPages={info.pages}
                    itemsPerPage={info.pageSize}
                    totalItems={info.count}
                    onPageChange={(page) => void loadItems(page, info.pageSize)}
                    onItemsPerPageChange={(pageSize) => void loadItems(1, pageSize)}
                    itemsPerPageOptions={[10, 20, 50, 100]}
                />
                <Svg
                    className="text-base-700"
                    name="refresh"
                    tooltip="Refrescar"
                    onClick={() => loadItems(info.currentPage, info.pageSize)}
                />
            </div>

            <Modal
                isFullRender
                isOpen={showFormModal}
                onClose={() => setShowFormModal(false)}
                sizeWidthModal={1180}
                sizeHeightModal={700}>
                <div className="flex flex-col gap-4 max-h-[80vh] overflow-y-auto pr-2">
                    <Text
                        type="h2"
                        text={
                            readOnly
                                ? 'Visualizar pool de componentes'
                                : selected
                                  ? 'Editar pool de componentes'
                                  : 'Agregar pool de componentes'
                        }
                        custom
                        className="text-center text-2xl font-semibold text-base-700"
                    />
                    <Divider />

                    <div className="grid grid-cols-1 xl:grid-cols-[1.35fr_0.85fr] gap-4">
                        <div className="space-y-4">
                            <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
                                <Input
                                    label="Pool"
                                    disabled
                                    value={selected?.clave ?? 'Se genera al guardar'}
                                    name={''}
                                />
                                <Input
                                    label="Baja"
                                    disabled
                                    value={selected?.baja ?? 'No'}
                                    name={''}
                                />
                                <Input
                                    label="Bolsa generada"
                                    disabled
                                    value={selected?.claveBolsa ?? 'Se genera al guardar'}
                                    name={''}
                                />
                                <Input
                                    label="Volumen perdido"
                                    disabled
                                    value={summary.volumenPerdido.toFixed(2)}
                                    name={''}
                                />
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
                                <div className="md:col-span-2">
                                    <SelectConBusqueda
                                        disabled={readOnly}
                                        label="Componente"
                                        options={componentOptions}
                                        value={form.componenteFk}
                                        onChange={(value) =>
                                            setForm((current) => ({
                                                ...current,
                                                componenteFk: value as number,
                                                detalles: [],
                                            }))
                                        }
                                    />
                                </div>
                                <SelectConBusqueda
                                    disabled={readOnly}
                                    label="Grupo"
                                    options={grupoOptions}
                                    value={form.grupoSanguineoFk}
                                    onChange={(value) =>
                                        setForm((current) => ({
                                            ...current,
                                            grupoSanguineoFk: value as number,
                                            detalles: [],
                                        }))
                                    }
                                />
                                <SelectConBusqueda
                                    disabled={readOnly}
                                    label="RH"
                                    options={rhOptions}
                                    value={form.grupoRhFk}
                                    onChange={(value) =>
                                        setForm((current) => ({
                                            ...current,
                                            grupoRhFk: value as number,
                                            detalles: [],
                                        }))
                                    }
                                />
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-4 gap-3 items-end">
                                <div className="flex items-center gap-2 rounded-sm border border-base-200 p-3 md:col-span-2">
                                    <input
                                        type="checkbox"
                                        checked={form.usarFechaMinimaVencimiento}
                                        disabled={readOnly}
                                        onChange={(event) =>
                                            setForm((current) => ({
                                                ...current,
                                                usarFechaMinimaVencimiento: event.target.checked,
                                            }))
                                        }
                                    />
                                    <span className="text-sm text-base-700">
                                        Usar fecha mínima en vencimiento
                                    </span>
                                </div>
                                <Input
                                    label="Fecha extracción"
                                    type="date"
                                    disabled={readOnly}
                                    value={form.fechaExtraccion}
                                    onChange={(event) =>
                                        setForm((current) => ({
                                            ...current,
                                            fechaExtraccion: event.target.value,
                                        }))
                                    }
                                    name={''}
                                />
                                <Input
                                    label="Fecha caducidad"
                                    type="date"
                                    disabled={readOnly || form.usarFechaMinimaVencimiento}
                                    value={form.fechaCaducidad}
                                    onChange={(event) =>
                                        setForm((current) => ({
                                            ...current,
                                            fechaCaducidad: event.target.value,
                                        }))
                                    }
                                    name={''}
                                />
                            </div>
                        </div>

                        <div className="border border-base-200 rounded-sm overflow-hidden h-fit">
                            <div className="bg-base-100 p-3 font-semibold text-base-700">
                                Detalle del pool
                            </div>
                            <div className="grid grid-cols-[1fr_90px] text-sm">
                                <div className="p-3 border-t border-r border-base-200">
                                    Bolsas totales
                                </div>
                                <div className="p-3 border-t border-base-200 text-right">
                                    {summary.bolsas}
                                </div>
                                <div className="p-3 border-t border-r border-base-200">
                                    Volumen perdido
                                </div>
                                <div className="p-3 border-t border-base-200 text-right">
                                    {summary.volumenPerdido.toFixed(2)}
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="flex items-center justify-between">
                        <Text
                            type="h3"
                            text="Unidades agregadas"
                            custom
                            className="text-xl text-base-700 font-semibold"
                        />
                        {!readOnly && (
                            <Button
                                text="Agregar bolsa"
                                typeButton="outline"
                                onClick={() => void openDetailModal()}
                            />
                        )}
                    </div>
                    <Divider />

                    <div className="border border-base-200 rounded-sm overflow-auto max-h-[240px]">
                        <Table columns={detailColumns} data={form.detalles} defaultWidth="160px" />
                    </div>

                    <div className="flex justify-end gap-3 pt-2">
                        <Button
                            text="Cerrar"
                            typeButton="outline"
                            onClick={() => setShowFormModal(false)}
                        />
                        {!readOnly && <Button text="Guardar" onClick={() => void submit()} />}
                    </div>
                </div>
            </Modal>

            <Modal
                isOpen={showDetailModal}
                onClose={() => setShowDetailModal(false)}
                sizeWidthModal={980}>
                <div className="flex flex-col gap-4 max-h-[76vh] overflow-y-auto pr-2">
                    <Text
                        type="h2"
                        text={
                            editingIndex === null
                                ? 'Buscar unidad del pool'
                                : 'Editar unidad del pool'
                        }
                        custom
                        className="text-center text-2xl font-semibold text-base-700"
                    />
                    <Divider />

                    <div className="grid grid-cols-1 lg:grid-cols-[1fr_0.82fr] gap-4">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                            <div className="md:col-span-2">
                                <SelectConBusqueda
                                    label="Unidad"
                                    options={availableOptions}
                                    value={detailForm.fragmentacionFk || ''}
                                    onChange={selectFragmentacion}
                                    placeholder="Seleccione una unidad"
                                />
                            </div>
                            <Input
                                label="Componente"
                                value={detailForm.componente}
                                disabled
                                name={''}
                            />
                            <Input label="Donador" value={detailForm.donador} disabled name={''} />
                            <Input
                                label="Grupo sanguíneo y RH"
                                value={`${detailForm.grupoSanguineo ?? ''} ${detailForm.grupoRh ?? ''}`.trim()}
                                disabled
                                name={''}
                            />
                            <Input
                                label="Reactivo"
                                value={detailForm.reactivo ?? ''}
                                disabled
                                name={''}
                            />
                            <Input
                                label="Fecha extracción"
                                value={formatDate(detailForm.fechaExtraccion)}
                                disabled
                                name={''}
                            />
                            <Input
                                label="Fecha caducidad"
                                value={formatDate(detailForm.fechaCaducidad)}
                                disabled
                                name={''}
                            />
                            <Input
                                label="Volumen"
                                type="number"
                                value={detailForm.volumen}
                                onChange={(event) =>
                                    setDetailForm((current) => ({
                                        ...current,
                                        volumen: event.target.value,
                                    }))
                                }
                                name={''}
                            />
                        </div>

                        <div className="border border-base-200 rounded-sm overflow-hidden h-fit">
                            <div className="bg-base-100 p-3 font-semibold text-base-700">
                                Información unidad
                            </div>
                            <div className="grid grid-cols-[170px_1fr] text-sm">
                                <div className="p-3 border-t border-r border-base-200">Unidad</div>
                                <div className="p-3 border-t border-base-200">
                                    {detailForm.unidad}
                                </div>
                                <div className="p-3 border-t border-r border-base-200">
                                    Componente
                                </div>
                                <div className="p-3 border-t border-base-200">
                                    {detailForm.componente}
                                </div>
                                <div className="p-3 border-t border-r border-base-200">Donador</div>
                                <div className="p-3 border-t border-base-200">
                                    {detailForm.donador}
                                </div>
                                <div className="p-3 border-t border-r border-base-200">
                                    Fecha de extracción
                                </div>
                                <div className="p-3 border-t border-base-200">
                                    {formatDate(detailForm.fechaExtraccion)}
                                </div>
                                <div className="p-3 border-t border-r border-base-200">
                                    Fecha de caducidad
                                </div>
                                <div className="p-3 border-t border-base-200">
                                    {formatDate(detailForm.fechaCaducidad)}
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="flex justify-end gap-3 pt-2">
                        <Button
                            text="Cancelar"
                            typeButton="outline"
                            onClick={() => setShowDetailModal(false)}
                        />
                        <Button text="Guardar unidad" onClick={saveDetail} />
                    </div>
                </div>
            </Modal>
        </div>
    );
}
