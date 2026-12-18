import { formatDateTime } from 'utils/formatDates';
import { useCallback, useEffect, useMemo, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';

import Button from 'components/Button';
import { Svg } from 'components/Svg';
import { Divider } from 'components/Divider';
import { Input } from 'components/Input';
import Modal from 'components/Modal';
import { Pagination } from 'components/Pagination';
import { SelectConBusqueda } from 'components/Select/SelectConBusqueda';
import { Table } from 'components/Table';
import { Text } from 'components/Text';
import type { _Column } from 'models/components/table';
import type {
    _RechazoIngreso,
    _RechazoIngresoAvailableItem,
    _RechazoIngresoCreateRequest,
    _RechazoIngresoDetalleForm,
    _RechazoIngresoForm,
    _RechazoIngresoSearchResponse,
} from 'models/bancoDeSangre/rechazoIngresos';
import type { RootState } from 'store/index';
import { actions } from 'store/slices';
import { requestApi } from 'utils/requestAPI';

type _Option = {
    label: string;
    value: string | number;
};

const emptyDetalle = (): _RechazoIngresoDetalleForm => ({
    ingresoFk: 0,
    clave: '',
    donador: '',
    paciente: '',
    grupo: '',
});

const emptyForm = (): _RechazoIngresoForm => ({
    motivoRechazoFk: '',
    complemento: '',
    detalles: [],
});

export default function RechazoIngresosPage() {
    const dispatch = useDispatch();
    const { user } = useSelector((state: RootState) => state.auth.log);
    const usuarioActual =
        `${user.usuario.nombre} ${user.usuario.apPaterno} ${user.usuario.apMaterno}`
            .replace(/\s+/g, ' ')
            .trim() || user.clave;
    const [items, setItems] = useState<_RechazoIngreso[]>([]);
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
    const [selected, setSelected] = useState<_RechazoIngreso | null>(null);
    const [fechaCreacion, setFechaCreacion] = useState('');
    const [form, setForm] = useState<_RechazoIngresoForm>(emptyForm);
    const [detailForm, setDetailForm] = useState<_RechazoIngresoDetalleForm>(emptyDetalle);
    const [availableIngresos, setAvailableIngresos] = useState<_RechazoIngresoAvailableItem[]>([]);
    const [motivoOptions, setMotivoOptions] = useState<_Option[]>([]);

    const loadItems = useCallback(
        async (page = 1, pageSize = info.pageSize) => {
            const params = new URLSearchParams({
                page: String(page),
                pageSize: String(pageSize),
            });

            if (search.trim()) {
                params.append('Busqueda', search.trim());
            }

            const response = await requestApi<_RechazoIngresoSearchResponse>({
                method: 'GET',
                target: `api/RechazoIngreso/Search?${params.toString()}`,
            });

            if (response.success) {
                setItems(response.data.data.results ?? []);
                setInfo({
                    ...response.data.data.info,
                    pages: Math.max(response.data.data.info.pages, 1),
                });
            }
        },
        [info.pageSize, search],
    );

    const loadCombos = useCallback(async () => {
        const response = await requestApi<_ItemCatalog[]>({
            method: 'GET',
            target: 'api/MotivoRechazo/Combo',
        });

        if (response.success) {
            setMotivoOptions(
                response.data.map((item) => ({
                    label: item.descripcion,
                    value: item.id,
                })),
            );
        }
    }, []);

    const loadAvailableIngresos = useCallback(async () => {
        const response = await requestApi<_RechazoIngresoAvailableItem[]>({
            method: 'GET',
            target: 'api/RechazoIngreso/IngresosDisponibles',
        });

        if (response.success) {
            setAvailableIngresos(response.data);
        }
    }, []);

    useEffect(() => {
        void loadCombos();
    }, [loadCombos]);

    useEffect(() => {
        void loadItems(1, info.pageSize);
    }, [loadItems, search]);

    const selectedIngresoIds = useMemo(
        () => new Set(form.detalles.map((detail) => detail.ingresoFk)),
        [form.detalles],
    );

    const availableOptions = useMemo<_Option[]>(
        () =>
            availableIngresos
                .filter((item) => !selectedIngresoIds.has(item.ingresoFk))
                .map((item) => ({
                    label: item.descripcion,
                    value: String(item.ingresoFk),
                })),
        [availableIngresos, selectedIngresoIds],
    );

    const columns = useMemo<_Column<_RechazoIngreso>[]>(
        () => [
            {
                accessor: 'numPaso',
                field: 'numPaso',
                header: 'Rechazo',
                nombre: 'Rechazo',
                render: (row) => row.numPaso,
            },
            {
                accessor: 'fechaCreo',
                field: 'fechaCreo',
                header: 'Fecha',
                nombre: 'Fecha',
                render: (row) => formatDateTime(row.fechaCreo),
            },
            {
                accessor: 'usuarioCreo',
                field: 'usuarioCreo',
                header: 'Usuario',
                nombre: 'Usuario',
                render: (row) => row.usuarioCreo,
            },
            {
                accessor: 'motivoRechazo',
                field: 'motivoRechazo',
                header: 'Motivo',
                nombre: 'Motivo',
                render: (row) => row.motivoRechazo ?? '',
            },
            {
                accessor: 'totalIngresos',
                field: 'totalIngresos',
                header: 'Ingresos',
                nombre: 'Ingresos',
                render: (row) => String(row.totalIngresos),
            },
            {
                accessor: 'acciones',
                field: 'acciones',
                header: 'Acciones',
                nombre: 'Acciones',
                width: '160px',
                render: (row) => (
                    <Button
                        text="Visualizar"
                        typeButton="outline"
                        className="min-w-24"
                        onClick={() => openView(row)}
                    />
                ),
            },
        ],
        [],
    );

    const openCreate = async () => {
        setSelected(null);
        setReadOnly(false);
        setForm(emptyForm());
        setFechaCreacion(new Date().toISOString());
        await loadAvailableIngresos();
        setShowFormModal(true);
    };

    const openView = async (item: _RechazoIngreso) => {
        const response = await requestApi<_RechazoIngreso>({
            method: 'GET',
            target: `api/RechazoIngreso/${item.numPaso}`,
        });

        if (!response.success) {
            dispatch(
                actions.general.setToast({
                    id: Date.now(),
                    message:
                        response.errors?.[0]?.message ??
                        'No fue posible cargar el detalle del rechazo.',
                    type: 'error',
                }),
            );
            return;
        }

        const current = response.data;
        setSelected(current);
        setReadOnly(true);
        setForm({
            motivoRechazoFk: current.detalles[0]?.motivoRechazoFk ?? '',
            complemento: current.detalles[0]?.complemento ?? '',
            detalles: current.detalles.map((detail) => ({
                ingresoFk: detail.ingresoFk,
                clave: detail.ingresoClave,
                donador: detail.donador,
                paciente: detail.paciente ?? '',
                grupo: '',
            })),
        });
        setShowFormModal(true);
    };

    const openDetailModal = async () => {
        setDetailForm(emptyDetalle());
        await loadAvailableIngresos();
        setShowDetailModal(true);
    };

    const addDetail = () => {
        if (
            !detailForm.ingresoFk ||
            !availableIngresos.some((item) => item.ingresoFk === detailForm.ingresoFk)
        ) {
            dispatch(
                actions.general.setToast({
                    id: Date.now(),
                    message: 'Debe seleccionar un ingreso disponible.',
                    type: 'warning',
                }),
            );
            return;
        }

        if (selectedIngresoIds.has(detailForm.ingresoFk)) {
            dispatch(
                actions.general.setToast({
                    id: Date.now(),
                    message: 'El ingreso ya fue agregado.',
                    type: 'warning',
                }),
            );
            return;
        }

        setForm((current) => ({
            ...current,
            detalles: [...current.detalles, detailForm],
        }));
        setShowDetailModal(false);
        setDetailForm(emptyDetalle());
    };

    const removeDetail = (ingresoFk: number) => {
        if (readOnly) return;
        setForm((current) => ({
            ...current,
            detalles: current.detalles.filter((item) => item.ingresoFk !== ingresoFk),
        }));
    };

    const submit = async () => {
        if (
            !form.motivoRechazoFk ||
            !motivoOptions.some((option) => option.value === form.motivoRechazoFk)
        ) {
            dispatch(
                actions.general.setToast({
                    id: Date.now(),
                    message: 'Debe seleccionar el motivo de rechazo.',
                    type: 'warning',
                }),
            );
            return;
        }

        if (form.detalles.length === 0) {
            dispatch(
                actions.general.setToast({
                    id: Date.now(),
                    message: 'Debe seleccionar al menos un ingreso.',
                    type: 'warning',
                }),
            );
            return;
        }

        const payload: _RechazoIngresoCreateRequest = {
            motivoRechazoFk: form.motivoRechazoFk,
            complemento: form.complemento.trim() || null,
            detalles: form.detalles.map((detail) => ({
                ingresoFk: detail.ingresoFk,
            })),
        };

        const response = await requestApi({
            method: 'POST',
            target: 'api/RechazoIngreso',
            data: payload,
        });

        if (!response.success) {
            dispatch(
                actions.general.setToast({
                    id: Date.now(),
                    message: response.errors?.[0]?.message ?? 'No fue posible guardar el rechazo.',
                    type: 'error',
                }),
            );
            return;
        }

        dispatch(
            actions.general.setToast({
                id: Date.now(),
                message: 'Rechazo guardado correctamente.',
                type: 'success',
            }),
        );
        setShowFormModal(false);
        setForm(emptyForm());
        void loadItems(info.currentPage, info.pageSize);
    };

    const detailColumns = useMemo<_Column<_RechazoIngresoDetalleForm>[]>(
        () => [
            {
                accessor: 'clave',
                field: 'clave',
                header: 'Ingreso',
                nombre: 'Ingreso',
                render: (row) => row.clave,
            },
            {
                accessor: 'donador',
                field: 'donador',
                header: 'Donador',
                nombre: 'Donador',
                render: (row) => row.donador,
            },
            {
                accessor: 'paciente',
                field: 'paciente',
                header: 'Paciente',
                nombre: 'Paciente',
                render: (row) => row.paciente,
            },
            {
                accessor: 'grupo',
                field: 'grupo',
                header: 'Grupo',
                nombre: 'Grupo',
                render: (row) => row.grupo,
            },
            {
                accessor: 'acciones',
                field: 'acciones',
                header: 'Acciones',
                nombre: 'Acciones',
                width: '120px',
                render: (row) =>
                    readOnly ? null : (
                        <Button
                            text="Quitar"
                            typeButton="outline"
                            className="min-w-20"
                            onClick={() => removeDetail(row.ingresoFk)}
                        />
                    ),
            },
        ],
        [readOnly],
    );

    return (
        <div className="h-full flex flex-col gap-3">
            <div className="flex items-end gap-3">
                <Input
                    label="Buscar"
                    value={search}
                    onChange={(event) => setSearch(event.target.value)}
                    width={420}
                />
                <Button text="Agregar" onClick={() => void openCreate()} />
            </div>

            <div className="flex-1 overflow-auto">
                <Table columns={columns} data={items} />
            </div>

            {items.length > 0 && (
                <div className="flex flex-wrap items-center gap-2">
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
                        onClick={() => void loadItems(1, info.pageSize)}
                    />
                </div>
            )}

            <Modal
                isFullRender
                isOpen={showFormModal}
                onClose={() => setShowFormModal(false)}
                sizeWidthModal={1280}
                sizeHeightModal={760}>
                <div className="space-y-4">
                    <Text custom className="text-center text-2xl font-semibold text-base-700">
                        {readOnly
                            ? 'Visualizar rechazo de ingresos'
                            : 'Agregar rechazo de ingresos'}
                    </Text>
                    <Divider />

                    <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                        <Input
                            disabled
                            label="Rechazo"
                            value={selected?.numPaso ?? 'Se genera al guardar'}
                        />
                        <Input
                            disabled
                            label="Fecha"
                            value={formatDateTime(selected?.fechaCreo ?? fechaCreacion)}
                        />
                        <Input disabled label="Usuario" value={selected?.usuarioCreo ?? usuarioActual} />
                    </div>

                    <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
                        <SelectConBusqueda
                            disabled={readOnly}
                            label="Motivo de rechazo"
                            required
                            options={motivoOptions}
                            value={form.motivoRechazoFk}
                            onChange={(value) =>
                                setForm((current) => ({
                                    ...current,
                                    motivoRechazoFk:
                                        typeof value === 'number' &&
                                        motivoOptions.some((option) => option.value === value)
                                            ? value
                                            : '',
                                }))
                            }
                        />
                        <Input
                            disabled={readOnly}
                            label="Complemento"
                            value={form.complemento}
                            onChange={(event) =>
                                setForm((current) => ({
                                    ...current,
                                    complemento: event.target.value,
                                }))
                            }
                        />
                    </div>

                    <div className="flex items-center justify-between">
                        <Text custom className="text-xl font-semibold text-base-700">
                            Ingresos rechazados
                        </Text>
                        {!readOnly && (
                            <Button text="Agregar ingreso" onClick={() => void openDetailModal()} />
                        )}
                    </div>

                    <div className="max-h-[360px] overflow-auto">
                        <Table columns={detailColumns} data={form.detalles} />
                    </div>

                    <div className="flex justify-end gap-3 pt-4">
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
                isFullRender
                isOpen={showDetailModal}
                onClose={() => setShowDetailModal(false)}
                sizeWidthModal={1040}
                sizeHeightModal={620}>
                <div className="space-y-4">
                    <Text custom className="text-center text-2xl font-semibold text-base-700">
                        Agregar ingreso al rechazo
                    </Text>
                    <Divider />

                    <div className="grid grid-cols-1 gap-4 md:grid-cols-[2fr_1fr]">
                        <div className="space-y-3">
                            <SelectConBusqueda
                                label="Ingreso"
                                required
                                options={availableOptions}
                                value={detailForm.ingresoFk ? String(detailForm.ingresoFk) : ''}
                                onChange={(value) => {
                                    const found = availableIngresos.find(
                                        (item) => item.ingresoFk === Number(value),
                                    );
                                    if (!found) return;
                                    setDetailForm({
                                        ingresoFk: found.ingresoFk,
                                        clave: found.clave,
                                        donador: found.donador,
                                        paciente: found.paciente ?? '',
                                        grupo: `${found.grupoSanguineo ?? ''} ${found.grupoRh ?? ''}`.trim(),
                                    });
                                }}
                            />
                            <Input disabled label="Donador" value={detailForm.donador} />
                            <Input disabled label="Paciente" value={detailForm.paciente} />
                            <Input disabled label="Grupo" value={detailForm.grupo} />
                        </div>

                        <div className="rounded-sm border border-base-200">
                            <div className="border-b border-base-200 bg-base-50 px-4 py-3">
                                <Text custom className="text-lg font-semibold text-base-700">
                                    Información ingreso
                                </Text>
                            </div>
                            <div className="grid grid-cols-[1fr_1.4fr] text-sm text-base-700">
                                <div className="border-b border-r border-base-200 px-4 py-3 font-medium">
                                    Ingreso
                                </div>
                                <div className="border-b border-base-200 px-4 py-3">
                                    {detailForm.clave}
                                </div>
                                <div className="border-b border-r border-base-200 px-4 py-3 font-medium">
                                    Donador
                                </div>
                                <div className="border-b border-base-200 px-4 py-3">
                                    {detailForm.donador}
                                </div>
                                <div className="border-b border-r border-base-200 px-4 py-3 font-medium">
                                    Paciente
                                </div>
                                <div className="border-b border-base-200 px-4 py-3">
                                    {detailForm.paciente}
                                </div>
                                <div className="border-b border-r border-base-200 px-4 py-3 font-medium">
                                    Grupo
                                </div>
                                <div className="border-b border-base-200 px-4 py-3">
                                    {detailForm.grupo}
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="flex justify-end gap-3">
                        <Button
                            text="Cancelar"
                            typeButton="outline"
                            onClick={() => setShowDetailModal(false)}
                        />
                        <Button text="Guardar ingreso" onClick={addDetail} />
                    </div>
                </div>
            </Modal>
        </div>
    );
}
