import { formatDateTime } from 'utils/formatDates';
import { useCallback, useEffect, useMemo, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';

import { actions } from 'store/slices';
import {
    ALMACEN_BOLSA_COLUMN_DEFINITIONS,
    renderBloodType,
    renderExpiry,
    renderSecurity,
    renderStatus,
} from 'pages/bancoDeSangre/almacenBolsas/AlmacenBolsasColumns';
import { EstatusBadge } from 'src/shared/bancoDeSangre/EstatusBolsa';
import { EstatusCaducidad } from 'src/shared/bancoDeSangre/EstatusCaducidad';
import { EstatusSeguridad } from 'src/shared/bancoDeSangre/EstatusSeguridad';
import { SelectConBusqueda } from 'components/Select/SelectConBusqueda';
import { useGetCatalogosDependiente } from 'src/utils/hooks/catalogos/useGetCatalogosDependientes';
import BuscadorConFiltros, { type Filtro } from 'src/shared/catalogos/BuscadorConFiltros';
import Button from 'components/Button';
import { Svg } from 'components/Svg';
import Checkbox from 'components/CheckBox';
import { Divider } from 'components/Divider';
import Modal from 'components/Modal';
import { Pagination } from 'components/Pagination';
import { Table } from 'components/Table';
import { Text } from 'components/Text';
import type { _Column } from 'models/components/table';
import type { _Option, _SelectProps } from 'models/components/select';
import type { RootState, AppDispatch } from 'store/index';
import type { _AlmacenBolsa, _AlmacenBolsaSearchFilters } from 'models/bancoDeSangre/almacenBolsas';

type _ModalAgregarDescarteBolsaProps = {
    isOpen: boolean;
    onClose: () => void;
};

type _FilterDraft = {
    tipoFragmentacionFk: string;
    componenteFk: string[];
    bolsaSegura: string;
    isCaducado: string;
    bolsaClave: string;
    grupoSanguineoFk: string;
    grupoRhFk: string;
    donador: string;
    busqueda: string;
    hasExternalSearch: string;
};

const EMPTY_FILTER_DRAFT: _FilterDraft = {
    tipoFragmentacionFk: '',
    componenteFk: [],
    bolsaSegura: '',
    isCaducado: '',
    bolsaClave: '',
    grupoSanguineoFk: '',
    grupoRhFk: '',
    donador: '',
    busqueda: '',
    hasExternalSearch: '',
};

const YES_NO_OPTIONS: _Option[] = [
    { label: 'Sí', value: 'true' },
    { label: 'No', value: 'false' },
];

const toInteger = (value: string) => (value.trim() ? Number(value) : undefined);
const toBoolean = (value: string) => (value === '' ? undefined : value === 'true');

const getRowKey = (row: _AlmacenBolsa) => String(row.fragmentacionId ?? row.referenciaId);

const normalizeStatus = (value?: string | null) =>
    value
        ?.trim()
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .toUpperCase();

const isRowSelectionDisabled = (row: _AlmacenBolsa) => {
    const fragmentacionId = row.fragmentacionId ?? row.referenciaId;
    return (
        !Number.isInteger(fragmentacionId) ||
        Number(fragmentacionId) <= 0 ||
        [row.estatusClave, row.estatus].some((status) =>
            ['TRANSFUNDIDA', 'TRANSFUNDIDO', 'BAJA'].includes(normalizeStatus(status) ?? ''),
        )
    );
};

const formatCellValue = (row: _AlmacenBolsa, field: keyof _AlmacenBolsa) => {
    const value = row[field];
    if (value === null || value === undefined || value === '') return '—';
    if (typeof value === 'boolean') return value ? 'Sí' : 'No';
    if (field === 'fechaFragmentacion' || field === 'fechaCreacionBolsa') {
        return formatDateTime(String(value));
    }
    return typeof value === 'number' ? value.toLocaleString('es-MX') : String(value);
};

const getDescarteBolsasColumns = (
    selectedRows: Set<string>,
    existingRows: Set<string>,
    onToggle: (row: _AlmacenBolsa) => void,
): _Column<_AlmacenBolsa>[] => [
    {
        accessor: 'acciones',
        header: 'Acciones',
        sortable: false,
        width: '80px',
        render: (row) => (
            <Checkbox
                name="add"
                checked={selectedRows.has(getRowKey(row)) || existingRows.has(getRowKey(row))}
                disabled={isRowSelectionDisabled(row) || existingRows.has(getRowKey(row))}
                title={
                    existingRows.has(getRowKey(row))
                        ? 'Esta bolsa ya está agregada al descarte'
                        : 'Seleccione una bolsa con fragmentación válida, no transfundida ni dada de baja'
                }
                onChange={() => onToggle(row)}
            />
        ),
    },
    ...ALMACEN_BOLSA_COLUMN_DEFINITIONS.map(({ field, nombre }) => ({
        accessor: field,
        cellStyle:
            field === 'grupoSanguineoFk' || field === 'abo'
                ? () => ({ padding: 0, height: '1px' })
                : undefined,
        field: String(field),
        header: nombre,
        render:
            field === 'abo'
                ? (row: _AlmacenBolsa) => renderBloodType(row)
                : field === 'estatus' || field === 'estatusClave'
                  ? (row: _AlmacenBolsa) => renderStatus(row)
                  : field === 'bolsaSegura'
                    ? (row: _AlmacenBolsa) => renderSecurity(row.bolsaSegura)
                    : field === 'fechaCaducidad'
                      ? (row: _AlmacenBolsa) => renderExpiry(row)
                      : field === 'isCaducado'
                        ? (row: _AlmacenBolsa) =>
                              row.isCaducado === null || row.isCaducado === undefined
                                  ? '—'
                                  : row.isCaducado
                                    ? 'Sí'
                                    : 'No'
                        : (row: _AlmacenBolsa) => formatCellValue(row, field),
    })),
];

const createSearchFilters = (draft: _FilterDraft): _AlmacenBolsaSearchFilters => ({
    TipoFragmentacionFk: toInteger(draft.tipoFragmentacionFk),
    ComponenteFk: draft.componenteFk.map(Number).filter(Number.isInteger),
    BolsaSegura: toBoolean(draft.bolsaSegura),
    IsCaducado: toBoolean(draft.isCaducado),
    BolsaClave: draft.bolsaClave.trim() || undefined,
    Donador: draft.donador.trim() || undefined,
    GrupoSanguineoFk: toInteger(draft.grupoSanguineoFk),
    GrupoRhFk: toInteger(draft.grupoRhFk),
    Busqueda: draft.busqueda.trim() || undefined,
    HasExternalSearch: toBoolean(draft.hasExternalSearch),
});

export const ModalAgregarDescarteBolsa = ({ isOpen, onClose }: _ModalAgregarDescarteBolsaProps) => {
    const dispatch = useDispatch<AppDispatch>();
    const state = useSelector((state: RootState) => state.bancoDeSangre.descarteBolsasAlmacen);
    const { componentes } = useSelector(
        (state: RootState) => state.administracion.catalogos.componenteReducer,
    );
    const { grupoRhCombo } = useSelector(
        (state: RootState) => state.administracion.catalogos.grupoRHReducer,
    );
    const { grupoSanguineoCombo } = useSelector(
        (state: RootState) => state.administracion.catalogos.grupoSanguineoReducer,
    );
    const { tipoFragmentacionCombo } = useSelector(
        (state: RootState) => state.administracion.catalogos.tipoFragmentacionReducer,
    );
    const [draft, setDraft] = useState<_FilterDraft>(EMPTY_FILTER_DRAFT);
    const [selectedRows, setSelectedRows] = useState<Record<string, _AlmacenBolsa>>({});
    const [motivoSalidaId, setMotivoSalidaId] = useState<string | number>('');
    const [initialPageSize] = useState(state.response.data.info.pageSize);
    const existingRows = useMemo(
        () => new Set(state.seleccionTemporal.map((item) => String(item.fragmentacionId))),
        [state.seleccionTemporal],
    );

    useGetCatalogosDependiente({
        context: 'AlmacenFragmentaciones',
        selector: (root: RootState) => root.bancoDeSangre.descarteBolsasAlmacen,
        catalogosDependientes: {
            Componente: componentes,
            GrupoRH: grupoRhCombo,
            GrupoSanguineo: grupoSanguineoCombo,
            TipoFragmentacion: tipoFragmentacionCombo,
        },
        actions: {
            getCatalogDependencies:
                actions.bancoDeSangre.descarteBolsasAlmacen.getCatalogDependencies,
            getCatalogDependenciesValidation:
                actions.bancoDeSangre.descarteBolsasAlmacen.getCatalogDependenciesValidation,
            getCatalogs: actions.bancoDeSangre.descarteBolsasAlmacen.getCatalogs,
        },
    });

    const toggleRow = useCallback(
        (row: _AlmacenBolsa) => {
            if (isRowSelectionDisabled(row) || existingRows.has(getRowKey(row))) return;

            const key = getRowKey(row);
            setSelectedRows((current) => {
                const next = { ...current };
                if (next[key]) delete next[key];
                else next[key] = row;
                return next;
            });
        },
        [existingRows],
    );

    const columns = useMemo(
        () => getDescarteBolsasColumns(new Set(Object.keys(selectedRows)), existingRows, toggleRow),
        [selectedRows, existingRows, toggleRow],
    );
    const info = state.response.data.info;

    const search = useCallback(
        (page: number, pageSize: number, filters: _AlmacenBolsaSearchFilters) => {
            dispatch(
                actions.bancoDeSangre.descarteBolsasAlmacen.search({
                    ...filters,
                    almacen: true,
                    page,
                    pageSize,
                }),
            );
        },
        [dispatch],
    );

    const motivoId = Number(motivoSalidaId);
    const canAdd =
        Number.isInteger(motivoId) &&
        motivoId > 0 &&
        state.motivoSalidaCombo.some((motivo) => Number(motivo.id) === motivoId) &&
        Object.keys(selectedRows).length > 0;

    const handleAgregar = () => {
        if (!canAdd) return;

        const seleccion = Object.values(selectedRows).flatMap((row) => {
            const fragmentacionId = row.fragmentacionId ?? row.referenciaId;
            return fragmentacionId === null || fragmentacionId === undefined
                ? []
                : [{ motivoSalidaId: motivoId, fragmentacionId, bolsa: row }];
        });

        const fragmentacionesExistentes = new Set(
            state.seleccionTemporal.map((item) => item.fragmentacionId),
        );
        const nuevasSelecciones = seleccion.filter(
            (item) => !fragmentacionesExistentes.has(item.fragmentacionId),
        );

        if (nuevasSelecciones.length === 0) return;
        dispatch(
            actions.bancoDeSangre.descarteBolsasAlmacen.setSeleccionTemporal([
                ...state.seleccionTemporal,
                ...nuevasSelecciones,
            ]),
        );
        onClose();
    };

    useEffect(() => {
        if (isOpen) {
            dispatch(actions.bancoDeSangre.descarteBolsasAlmacen.getMotivosSalida());
            search(1, initialPageSize, {});
        }
    }, [dispatch, isOpen, initialPageSize, search]);

    const update = (name: keyof _FilterDraft, value: string | string[]) =>
        setDraft((current) => ({ ...current, [name]: value }));

    const selectFilter = (
        name: keyof _FilterDraft,
        label: string,
        options: _Option[],
        extra: Partial<_SelectProps> = {},
    ): Filtro => ({
        ...extra,
        type: 'select',
        name,
        label,
        options,
        placeholder: 'Todos',
        allowClear: true,
        width: 210,
        value: draft[name] as string,
        onChange: (value) => update(name, String(value)),
        onClear: () => update(name, ''),
    });

    const filtros: Filtro[] = [
        {
            type: 'input',
            name: 'busqueda',
            label: 'Búsqueda general',
            value: draft.busqueda,
            width: 220,
            onChange: (event) => update('busqueda', event.target.value),
        },
        {
            type: 'input',
            name: 'bolsaClave',
            label: 'Clave de bolsa',
            value: draft.bolsaClave,
            width: 220,
            onChange: (event) => update('bolsaClave', event.target.value),
        },
        {
            type: 'input',
            name: 'donador',
            label: 'Donador',
            value: draft.donador,
            width: 220,
            onChange: (event) => update('donador', event.target.value),
        },
        selectFilter(
            'tipoFragmentacionFk',
            'Tipo de fragmentación',
            tipoFragmentacionCombo?.data.map((item) => ({
                label: item.descripcion,
                value: item.id,
            })) ?? [],
        ),
        selectFilter(
            'grupoSanguineoFk',
            'Grupo sanguíneo',
            grupoSanguineoCombo?.data.map((item) => ({
                label: item.descripcion,
                value: item.id,
            })) ?? [],
        ),
        selectFilter(
            'grupoRhFk',
            'Grupo Rh',
            grupoRhCombo?.data.map((item) => ({ label: item.descripcion, value: item.id })) ?? [],
        ),
        {
            type: 'multi-select',
            name: 'componenteFk',
            label: 'Componente',
            options:
                componentes?.data.map((item) => ({ label: item.descripcion, value: item.id })) ??
                [],
            value: draft.componenteFk,
            placeholder: 'Selecciona componentes',
            selectedLabel: (count) => `${count} componente${count === 1 ? '' : 's'}`,
            showSelectAll: true,
            selectAllLabel: 'Todos los componentes',
            width: 240,
            onChange: (value) => update('componenteFk', value),
        },
        selectFilter('bolsaSegura', 'Bolsa segura', YES_NO_OPTIONS),
        selectFilter('isCaducado', 'Caducado', YES_NO_OPTIONS),
        selectFilter('hasExternalSearch', 'Búsqueda externa', YES_NO_OPTIONS),
    ];

    return (
        <Modal isOpen={isOpen} onClose={onClose} sizeWidthModal={1400}>
            <div className="flex max-h-[85vh] min-h-0 flex-col gap-3">
                <h2 className="text-center text-2xl font-semibold text-base-700">
                    Agregar bolsa al descarte
                </h2>
                <Divider />
                <BuscadorConFiltros
                    filtros={filtros}
                    filtersVisible
                    searchOnClick={() => search(1, info.pageSize, createSearchFilters(draft))}
                    onClearClick={() => {
                        setDraft(EMPTY_FILTER_DRAFT);
                        search(1, info.pageSize, {});
                    }}
                />
                <div
                    role="group"
                    aria-label="Simbología de estatus, seguridad y caducidad"
                    className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 rounded border border-base-200 bg-base-50 px-2 py-1.5">
                    <div className="flex flex-wrap items-center gap-2 py-2">
                        <Text
                            text="Estatus: "
                            custom
                            className="text-sm text-base-700 font-medium"
                        />
                        <EstatusBadge />
                        <Text
                            text="Seguridad: "
                            custom
                            className="text-sm text-base-700 font-medium"
                        />
                        <EstatusSeguridad />
                        <Text
                            text="Caducidad: "
                            custom
                            className="text-sm text-base-700 font-medium"
                        />
                        <EstatusCaducidad />
                    </div>
                </div>
                <div className="min-h-0 flex-1 overflow-hidden rounded-sm border border-base-200">
                    <Table
                        columns={columns}
                        data={state.response.data.results}
                        loading={state.loading}
                        maxHeight="45vh"
                    />
                </div>
                <div className="flex flex-wrap items-center gap-2">
                    <Pagination
                        currentPage={info.currentPage}
                        totalPages={Math.max(info.pages, 1)}
                        itemsPerPage={info.pageSize}
                        totalItems={info.count}
                        onPageChange={(page) => search(page, info.pageSize, state.params ?? {})}
                        onItemsPerPageChange={(pageSize) => search(1, pageSize, state.params ?? {})}
                    />
                    <Svg
                        className="text-base-700"
                        name="refresh"
                        tooltip="Refrescar"
                        onClick={() => search(info.currentPage, info.pageSize, state.params ?? {})}
                    />
                </div>
                <div className="flex items-end justify-end gap-3">
                    <SelectConBusqueda
                        label="Motivo de salida"
                        name="motivoSalidaId"
                        onChange={(value) =>
                            setMotivoSalidaId(
                                value === null || typeof value === 'boolean' ? '' : value,
                            )
                        }
                        options={state.motivoSalidaCombo.map((motivo) => ({
                            label: motivo.descripcion,
                            value: motivo.id,
                        }))}
                        value={motivoSalidaId}
                        width={280}
                    />
                    <Button text="Cerrar" onClick={onClose} typeButton="tertiary" />
                    <Button
                        disabled={!canAdd}
                        text="Agregar"
                        onClick={handleAgregar}
                        typeButton="secondary"
                    />
                </div>
            </div>
        </Modal>
    );
};
