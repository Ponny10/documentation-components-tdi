import { useEffect, useMemo, useRef, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';

import Button from 'components/Button';
import ColumnManager from 'components/ColumnManager';
import { Pagination } from 'components/Pagination';
import { Svg } from 'components/Svg';
import { Table } from 'components/Table';
import type {
    _OrderColumns,
    _OrderColumnsRequest,
} from 'models/administracion/catalogos/baseCatalog';
import type {
    _AlmacenBolsa,
    _AlmacenBolsaSearchFilters,
    _AlmacenBolsaSearchParams,
} from 'models/bancoDeSangre/almacenBolsas';
import type { _Column } from 'models/components/table';
import type { _Option, _SelectProps } from 'models/components/select';
import type { RootState } from 'store/index';
import { actions } from 'store/slices';
import BuscadorConFiltros, { type Filtro } from 'src/shared/catalogos/BuscadorConFiltros';
import { EstatusBadge } from 'src/shared/bancoDeSangre/EstatusBolsa';
import { EstatusCaducidad } from 'src/shared/bancoDeSangre/EstatusCaducidad';
import { EstatusSeguridad } from 'src/shared/bancoDeSangre/EstatusSeguridad';
import { useGetCatalogosDependiente } from 'src/utils/hooks/catalogos/useGetCatalogosDependientes';
import { useColumnManager } from 'utils/hooks/useColumnManager';
import { useTabParams } from 'utils/hooks/useTabParams';
import { createLocalStorageCache } from 'utils/localStorageCache';

import { getAlmacenBolsaColumns, getDefaultAlmacenBolsaOrderColumns } from './AlmacenBolsasColumns';
import ResumenAlmacenBolsas from './ResumenAlmacenBolsas';
import { Text } from 'components/Text';
import Checkbox from 'components/CheckBox';
import { SkeletonTable } from 'components/Skeleton';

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

type _PersistedFilters = {
    draft: _FilterDraft;
    keys: _FilterKey[];
    statuses: string[];
};

type _FilterKey = keyof _FilterDraft;
type _ScalarFilterKey = Exclude<_FilterKey, 'componenteFk'>;

const FILTER_OPTIONS: { key: _FilterKey; label: string }[] = [
    { key: 'busqueda', label: 'Búsqueda general' },
    { key: 'bolsaClave', label: 'Clave de bolsa' },
    { key: 'donador', label: 'Donador' },
    { key: 'tipoFragmentacionFk', label: 'Tipo de fragmentación' },
    { key: 'componenteFk', label: 'Componente' },
    { key: 'grupoSanguineoFk', label: 'Grupo sanguíneo' },
    { key: 'grupoRhFk', label: 'Grupo Rh' },
    { key: 'bolsaSegura', label: 'Bolsa segura' },
    { key: 'isCaducado', label: 'Caducado' },
    { key: 'hasExternalSearch', label: 'Búsqueda externa' },
];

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

const OPCIONES_SI_NO: _Option[] = [
    { label: 'Sí', value: 'true' },
    { label: 'No', value: 'false' },
];

const SECURITY_STATUSES = new Set(['Segura', 'No segura', 'Sin Dato']);
const EXPIRY_STATUSES = new Set(['Vigente', 'Próximo a caducar', 'Caducada', 'Sin fecha']);

const toOptionalInteger = (value: string): number | undefined => {
    if (!value.trim()) return undefined;
    const parsed = Number(value);
    if (!Number.isInteger(parsed) || parsed < -2147483648 || parsed > 2147483647) {
        return undefined;
    }
    return parsed;
};

const toOptionalBoolean = (value: string): boolean | undefined => {
    if (value === 'true') return true;
    if (value === 'false') return false;
    return undefined;
};

const createSearchFilters = (
    draft: _FilterDraft,
    selectedFilters: _FilterKey[],
    selectedStatuses: string[],
): _AlmacenBolsaSearchFilters => {
    const filters: _AlmacenBolsaSearchFilters = {};
    const isSelected = (key: _FilterKey) => selectedFilters.includes(key);
    const tipoFragmentacionFk = toOptionalInteger(draft.tipoFragmentacionFk);
    const componenteFk = draft.componenteFk
        .map(toOptionalInteger)
        .filter((value): value is number => value !== undefined);
    const grupoSanguineoFk = toOptionalInteger(draft.grupoSanguineoFk);
    const grupoRhFk = toOptionalInteger(draft.grupoRhFk);
    const bolsaSegura = toOptionalBoolean(draft.bolsaSegura);
    const isCaducado = toOptionalBoolean(draft.isCaducado);
    const hasExternalSearch = toOptionalBoolean(draft.hasExternalSearch);
    const bolsaClave = draft.bolsaClave.trim();
    const donador = draft.donador.trim();
    const busqueda = draft.busqueda.trim();

    if (selectedStatuses.length > 0) filters.Estatus = selectedStatuses;
    if (isSelected('tipoFragmentacionFk') && tipoFragmentacionFk !== undefined) {
        filters.TipoFragmentacionFk = tipoFragmentacionFk;
    }
    if (isSelected('componenteFk') && componenteFk.length > 0) {
        filters.ComponenteFk = componenteFk;
    }
    if (isSelected('grupoSanguineoFk') && grupoSanguineoFk !== undefined) {
        filters.GrupoSanguineoFk = grupoSanguineoFk;
    }
    if (isSelected('grupoRhFk') && grupoRhFk !== undefined) filters.GrupoRhFk = grupoRhFk;
    if (isSelected('bolsaSegura') && bolsaSegura !== undefined) {
        filters.BolsaSegura = bolsaSegura;
    }
    if (isSelected('isCaducado') && isCaducado !== undefined) filters.IsCaducado = isCaducado;
    if (isSelected('hasExternalSearch') && hasExternalSearch !== undefined) {
        filters.HasExternalSearch = hasExternalSearch;
    }
    if (isSelected('bolsaClave') && bolsaClave) filters.BolsaClave = bolsaClave;
    if (isSelected('donador') && donador) filters.Donador = donador;
    if (isSelected('busqueda') && busqueda) filters.Busqueda = busqueda;
    return filters;
};

const mergeColumns = (preferences: _OrderColumns[]): _OrderColumns[] => {
    const defaults = getDefaultAlmacenBolsaOrderColumns();
    const preferencesByField = new Map(preferences.map((column) => [column.field, column]));
    let nextOrder = preferences.reduce((max, column) => Math.max(max, column.orden), 0);

    return defaults
        .map((column) => {
            const preference = preferencesByField.get(column.field);
            if (preference) return { ...column, ...preference };
            nextOrder += 1;
            return { ...column, orden: nextOrder };
        })
        .sort((first, second) => first.orden - second.orden);
};

const getStorageKey = (userId: string | number) => `almacenBolsas:filtros:v1:${userId}`;

const validatePersistedFilters = (value: unknown): _PersistedFilters | null => {
    if (typeof value !== 'object' || value === null) return null;

    const cached = value as Partial<Record<keyof _PersistedFilters, unknown>>;
    const draft = { ...EMPTY_FILTER_DRAFT };
    if (typeof cached.draft === 'object' && cached.draft !== null) {
        const cachedDraft = cached.draft as Partial<Record<_FilterKey, unknown>>;
        for (const { key } of FILTER_OPTIONS) {
            const field = cachedDraft[key];
            if (key === 'componenteFk') {
                if (Array.isArray(field)) {
                    draft[key] = field.filter((item: unknown) => typeof item === 'string');
                }
            } else if (typeof field === 'string') {
                draft[key] = field;
            }
        }
    }

    return {
        draft,
        keys: Array.isArray(cached.keys)
            ? cached.keys.filter((key: unknown): key is _FilterKey =>
                  FILTER_OPTIONS.some((option) => option.key === key),
              )
            : [],
        statuses: Array.isArray(cached.statuses)
            ? cached.statuses.filter((status: unknown) => typeof status === 'string')
            : [],
    };
};

export default function AlmacenBolsasPage() {
    const dispatch = useDispatch();
    const bolsaClave = useTabParams<{ claveBolsa?: string }>(
        'bancodesangre/almacendebolsas',
    )?.claveBolsa?.trim();
    const almacenState = useSelector((state: RootState) => state.bancoDeSangre.almacenBolsas);
    const userId = useSelector((state: RootState) => state.auth.log.user.clave ?? 'anonimo');
    const filtersCache = createLocalStorageCache(getStorageKey(userId), validatePersistedFilters);

    const [persisted] = useState(() => (bolsaClave ? null : filtersCache.read()));

    const [filterDraft, setFilterDraft] = useState<_FilterDraft>(() => ({
        ...(persisted?.draft ?? EMPTY_FILTER_DRAFT),
        bolsaClave: bolsaClave ?? persisted?.draft.bolsaClave ?? '',
    }));
    const [selectedFilterKeys, setSelectedFilterKeys] = useState<_FilterKey[]>(() =>
        bolsaClave ? ['bolsaClave'] : (persisted?.keys ?? []),
    );
    const [selectedStatuses, setSelectedStatuses] = useState<string[]>(
        () => persisted?.statuses ?? [],
    );
    const [isFilterMenuOpen, setIsFilterMenuOpen] = useState(false);
    const filterMenuRef = useRef<HTMLDivElement>(null);
    const activeFilterCount = selectedFilterKeys.length + selectedStatuses.length;

    const {
        response,
        summary,
        loading,
        error,
        orderColumns: savedColumns,
        vistaId,
        params,
    } = almacenState;
    const rows: _AlmacenBolsa[] = response.data.results;
    const paginationInfo = response.data.info;
    const orderColumns = useMemo(() => mergeColumns(savedColumns), [savedColumns]);
    const columns = useMemo<_Column<_AlmacenBolsa>[]>(
        () => getAlmacenBolsaColumns(orderColumns),
        [orderColumns],
    );

    const visibleColumnsCount = columns.filter((column) => column.visible !== false).length;

    const activeFilters = useMemo<_AlmacenBolsaSearchFilters>(() => {
        if (!params) return {};
        const { ...filters } = params;
        return filters;
    }, [params]);

    const {
        columnOrder,
        setColumnOrder,
        handleDrop,
        handleManagerDragOver,
        handleManagerDragStart,
    } = useColumnManager(columns);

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

    useEffect(() => {
        const persistedFilters = persisted
            ? createSearchFilters(persisted.draft, persisted.keys, persisted.statuses)
            : {};
        const initialSearch: _AlmacenBolsaSearchParams = {
            almacen: true,
            page: 1,
            pageSize: 10,
            ...(bolsaClave ? { BolsaClave: bolsaClave } : persistedFilters),
        };
        dispatch(actions.bancoDeSangre.almacenBolsas.search(initialSearch));
    }, [dispatch, bolsaClave, persisted]);

    useEffect(() => {
        if (!isFilterMenuOpen) return;

        const closeOnOutsideClick = (event: PointerEvent) => {
            if (event.target instanceof Node && !filterMenuRef.current?.contains(event.target)) {
                setIsFilterMenuOpen(false);
            }
        };
        const closeOnEscape = (event: KeyboardEvent) => {
            if (event.key === 'Escape') setIsFilterMenuOpen(false);
        };

        document.addEventListener('pointerdown', closeOnOutsideClick);
        document.addEventListener('keydown', closeOnEscape);
        return () => {
            document.removeEventListener('pointerdown', closeOnOutsideClick);
            document.removeEventListener('keydown', closeOnEscape);
        };
    }, [isFilterMenuOpen]);

    useGetCatalogosDependiente({
        context: 'AlmacenFragmentaciones',
        selector: (state: RootState) => state.bancoDeSangre.almacenBolsas,
        catalogosDependientes: {
            Componente: componentes,
            GrupoRH: grupoRhCombo,
            GrupoSanguineo: grupoSanguineoCombo,
            TipoFragmentacion: tipoFragmentacionCombo,
        },
        actions: {
            getCatalogDependencies: actions.bancoDeSangre.almacenBolsas.getCatalogDependencies,
            getCatalogDependenciesValidation:
                actions.bancoDeSangre.almacenBolsas.getCatalogDependenciesValidation,
            getCatalogs: actions.bancoDeSangre.almacenBolsas.getCatalogs,
        },
    });

    const dispatchSearch = (
        page: number,
        pageSize: number,
        filters: _AlmacenBolsaSearchFilters,
    ) => {
        dispatch(
            actions.bancoDeSangre.almacenBolsas.search({
                ...filters,
                page,
                pageSize,
                almacen: true,
            }),
        );
    };

    const applyFilters = () => {
        filtersCache.write({
            draft: filterDraft,
            keys: selectedFilterKeys,
            statuses: selectedStatuses,
        });
        dispatchSearch(
            1,
            paginationInfo.pageSize,
            createSearchFilters(filterDraft, selectedFilterKeys, selectedStatuses),
        );
    };

    const clearFilters = () => {
        setFilterDraft(EMPTY_FILTER_DRAFT);
        setSelectedFilterKeys([]);
        setSelectedStatuses([]);
        dispatchSearch(1, paginationInfo.pageSize, {});
        filtersCache.clear();
    };

    const toggleStatus = (status: string) => {
        const next = selectedStatuses.includes(status)
            ? selectedStatuses.filter((selected) => selected !== status)
            : [...selectedStatuses, status];
        setSelectedStatuses(next);
        filtersCache.write({
            draft: filterDraft,
            keys: selectedFilterKeys,
            statuses: next,
        });
        dispatchSearch(1, paginationInfo.pageSize, {
            ...activeFilters,
            Estatus: next.length > 0 ? next : undefined,
        });
    };

    const toggleFilter = (key: _FilterKey) => {
        const isSelected = selectedFilterKeys.includes(key);
        setSelectedFilterKeys((current) =>
            isSelected ? current.filter((selected) => selected !== key) : [...current, key],
        );
        if (isSelected) {
            if (key === 'componenteFk') {
                setFilterDraft((current) => ({ ...current, componenteFk: [] }));
            } else {
                setFilterDraft((current) => ({ ...current, [key]: '' }));
            }
        }
    };

    const handlePageChange = (page: number) => {
        dispatchSearch(page, paginationInfo.pageSize, activeFilters);
    };

    const handlePageSizeChange = (pageSize: number) => {
        dispatchSearch(1, pageSize, activeFilters);
    };

    const updateColumnVisibility = (column: _Column<_AlmacenBolsa>, visible: boolean) => {
        if (!column.field) return;
        dispatch(
            actions.bancoDeSangre.almacenBolsas.setOrderColumnsLocally(
                orderColumns.map((currentColumn) =>
                    currentColumn.field === column.field
                        ? { ...currentColumn, visible }
                        : currentColumn,
                ),
            ),
        );
    };

    const saveColumns = (updatedColumns: _Column<_AlmacenBolsa>[]) => {
        const nextOrderColumns: _OrderColumns[] = updatedColumns.flatMap((column, index) => {
            if (!column.field) return [];
            return [
                {
                    ...(column.vistaId ? { vistaId: column.vistaId } : {}),
                    ...(column.vistaColumnaId ? { vistaColumnaId: column.vistaColumnaId } : {}),
                    field: column.field,
                    nombre: column.nombre ?? column.header,
                    visible: column.visible !== false,
                    orden: index + 1,
                },
            ];
        });

        dispatch(actions.bancoDeSangre.almacenBolsas.setOrderColumnsLocally(nextOrderColumns));

        const preferences: _OrderColumnsRequest[] = nextOrderColumns.flatMap((column) => {
            if (
                vistaId === null ||
                column.vistaId !== vistaId ||
                !Number.isInteger(column.vistaColumnaId)
            ) {
                return [];
            }
            return [
                {
                    vistaId,
                    vistaColumnaId: column.vistaColumnaId as number,
                    visible: column.visible,
                    orden: column.orden,
                },
            ];
        });

        if (preferences.length === 0) {
            dispatch(
                actions.general.setToast({
                    id: Date.now(),
                    message:
                        'Las columnas se actualizaron para esta sesión, pero no hay preferencias cargadas para guardarlas.',
                    type: 'warning',
                }),
            );
            return;
        }

        dispatch(actions.bancoDeSangre.almacenBolsas.saveOrderColumns(preferences));
    };

    const refresh = () =>
        dispatchSearch(paginationInfo.currentPage, paginationInfo.pageSize, activeFilters);

    const updateDraft = <Key extends _FilterKey>(name: Key, value: _FilterDraft[Key]) =>
        setFilterDraft((current) => ({ ...current, [name]: value }));

    const textFilter = (name: _ScalarFilterKey, label: string): Filtro => ({
        type: 'input',
        name,
        label,
        value: filterDraft[name],
        width: 240,
        onChange: (event) => updateDraft(name, event.target.value),
    });

    const selectFilter = (
        name: _ScalarFilterKey,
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
        width: 220,
        value: filterDraft[name] || undefined,
        onChange: (value) => updateDraft(name, String(value)),
        onClear: () => updateDraft(name, ''),
    });

    const multiSelectFilter = (
        name: 'componenteFk',
        label: string,
        options: _Option[],
    ): Filtro => ({
        type: 'multi-select',
        name,
        label,
        options,
        value: filterDraft[name],
        placeholder: 'Selecciona uno o más componentes',
        selectedLabel: (count) => `${count} componente${count === 1 ? '' : 's'}`,
        showSelectAll: true,
        selectAllLabel: 'Todos los componentes',
        width: 260,
        onChange: (values) => updateDraft(name, values),
    });

    const filtros: Filtro[] = [
        textFilter('busqueda', 'Búsqueda general'),
        textFilter('bolsaClave', 'Clave de bolsa'),
        textFilter('donador', 'Donador'),
        selectFilter(
            'tipoFragmentacionFk',
            'Tipo de fragmentación',
            tipoFragmentacionCombo?.data.map((tipo) => ({
                label: tipo.descripcion,
                value: tipo.id,
            })) ?? [],
        ),
        selectFilter(
            'grupoSanguineoFk',
            'Grupo Sanguineo',
            grupoSanguineoCombo?.data.map((grupo) => ({
                label: grupo.descripcion,
                value: grupo.id,
            })) ?? [],
        ),
        selectFilter(
            'grupoRhFk',
            'Grupo Rh',
            grupoRhCombo?.data.map((grupo) => ({
                label: grupo.descripcion,
                value: grupo.id,
            })) ?? [],
        ),
        multiSelectFilter(
            'componenteFk',
            'Componente',
            componentes?.data.map((componente) => ({
                label: componente.descripcion,
                value: componente.id,
            })) ?? [],
        ),
        selectFilter('bolsaSegura', 'Bolsa segura', OPCIONES_SI_NO),
        selectFilter('isCaducado', 'Caducado', OPCIONES_SI_NO),
        selectFilter('hasExternalSearch', 'Búsqueda externa', OPCIONES_SI_NO),
    ];
    const visibleFilterControls = filtros.filter(({ name }) =>
        FILTER_OPTIONS.some(({ key }) => key === name && selectedFilterKeys.includes(key)),
    );
    const selectedFilterSummaries = FILTER_OPTIONS.flatMap(({ key, label }) => {
        if (!selectedFilterKeys.includes(key)) return [];
        const draftValue = filterDraft[key];
        const value = Array.isArray(draftValue) ? draftValue.join(', ') : draftValue.trim();
        if (!value) return [];

        const filter = filtros.find(({ name }) => name === key);
        let optionLabel: string | undefined;
        if (filter?.type === 'select') {
            optionLabel = filter.options.find((option) => String(option.value) === value)?.label;
        } else if (filter?.type === 'multi-select' && Array.isArray(draftValue)) {
            optionLabel = filter.options
                .filter((option) => draftValue.includes(String(option.value)))
                .map((option) => option.label)
                .join(', ');
        }

        return [{ key, label, value: optionLabel ?? value }];
    });

    return (
        <div className="grid h-full min-h-0 grid-cols-1 grid-rows-[minmax(0,1fr)_minmax(220px,35%)] gap-3 overflow-hidden bg-white p-4 lg:grid-cols-[minmax(0,1fr)_minmax(320px,32%)] lg:grid-rows-1">
            <div className="flex min-h-0 min-w-0 flex-col gap-2">
                <section className="shrink-0 rounded-sm bg-white p-3 shadow">
                    <BuscadorConFiltros
                        filtros={visibleFilterControls}
                        filterToggle={
                            <div className="relative" ref={filterMenuRef}>
                                <Button
                                    aria-controls="almacen-bolsas-filter-menu"
                                    aria-expanded={isFilterMenuOpen}
                                    aria-haspopup="true"
                                    aria-label="Elegir filtros"
                                    onClick={() => setIsFilterMenuOpen((open) => !open)}
                                    typeButton="custom"
                                    className={`px-2 text-sm text-base-700 hover:bg-base-200 ${isFilterMenuOpen || activeFilterCount > 0 ? 'bg-base-50' : 'bg-base-50'}`}>
                                    <div className="flex items-center gap-2">
                                        <Svg name="ui_checks_grid" />
                                        <Text
                                            className="text-base-700 text-sm"
                                            custom
                                            text="Filtros"
                                        />
                                        {activeFilterCount > 0 && (
                                            <span className="rounded-full bg-base-200 px-1.5 py-0.5 text-xs leading-none">
                                                {activeFilterCount}
                                            </span>
                                        )}
                                        <Svg
                                            name={isFilterMenuOpen ? 'chevron_up' : 'chevron_down'}
                                            size={12}
                                        />
                                    </div>
                                </Button>
                                {isFilterMenuOpen && (
                                    <div
                                        id="almacen-bolsas-filter-menu"
                                        aria-label="Agregar filtros"
                                        role="group"
                                        className="absolute left-0 top-full z-30 mt-2 w-64 rounded-md border border-base-200 bg-white p-2 shadow-lg">
                                        <Text
                                            custom
                                            className="text-base-700 text-sm font-medium"
                                            text="Seleccionar filtros"
                                        />
                                        <div className="max-h-72 overflow-y-auto">
                                            {FILTER_OPTIONS.map(({ key, label }) => (
                                                <div
                                                    key={key}
                                                    className="flex flex-col cursor-pointer gap-2 p-2 rounded text-sm text-base-700 hover:bg-base-50">
                                                    <Checkbox
                                                        name={`${key + label}`}
                                                        checked={selectedFilterKeys.includes(key)}
                                                        onChange={() => toggleFilter(key)}
                                                        label={label}
                                                    />
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                )}
                            </div>
                        }
                        filtersVisible={visibleFilterControls.length > 0}
                        filtersPanelId="almacen-bolsas-filters"
                        searchOnClick={applyFilters}
                        onClearClick={clearFilters}
                    />
                    {selectedStatuses.length > 0 && (
                        <div
                            aria-label="Filtros de estatus seleccionados"
                            className="mt-2 flex flex-wrap items-center gap-2">
                            <span className="text-xs font-semibold text-base-600">Estatus:</span>
                            {selectedStatuses.map((status) => (
                                <span
                                    key={status}
                                    className="status-filter-enter motion-reduce:animate-none">
                                    {SECURITY_STATUSES.has(status) ? (
                                        <EstatusSeguridad
                                            estatus={status}
                                            onRemove={() => toggleStatus(status)}
                                        />
                                    ) : EXPIRY_STATUSES.has(status) ? (
                                        <EstatusCaducidad
                                            estatus={status}
                                            onRemove={() => toggleStatus(status)}
                                        />
                                    ) : (
                                        <EstatusBadge
                                            estatus={status}
                                            onRemove={() => toggleStatus(status)}
                                        />
                                    )}
                                </span>
                            ))}
                        </div>
                    )}
                    {selectedFilterSummaries.length > 0 && (
                        <p
                            aria-label="Filtros seleccionados"
                            className="mt-2 flex flex-wrap gap-x-2 text-xs text-base-600">
                            <span className="font-semibold">Filtrando por:</span>
                            {selectedFilterSummaries.map(({ key, label, value }, index) => (
                                <span key={key}>
                                    {label}: {value}
                                    {index < selectedFilterSummaries.length - 1 ? ' ·' : ''}
                                </span>
                            ))}
                        </p>
                    )}
                </section>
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
                        <EstatusBadge onSelect={toggleStatus} selected={selectedStatuses} />
                        <Text
                            text="Seguridad: "
                            custom
                            className="text-sm text-base-700 font-medium"
                        />
                        <EstatusSeguridad onSelect={toggleStatus} selected={selectedStatuses} />
                        <Text
                            text="Caducidad: "
                            custom
                            className="text-sm text-base-700 font-medium"
                        />
                        <EstatusCaducidad onSelect={toggleStatus} selected={selectedStatuses} />
                    </div>
                </div>
                <div className="min-h-0 flex-1 overflow-auto rounded-sm bg-white shadow">
                    {error ? (
                        <div className="p-4 text-center text-red-700" role="alert">
                            {error}
                        </div>
                    ) : loading ? (
                        <SkeletonTable
                            columns={visibleColumnsCount || 6}
                            rows={Math.min(paginationInfo.pageSize || 10, 10)}
                            defaultWidth="170px"
                        />
                    ) : (
                        <Table
                            columns={columns}
                            customOrder={columnOrder}
                            data={rows}
                            defaultWidth="170px"
                            handleManagerDragStart={handleManagerDragStart}
                            handleManagerDragOver={handleManagerDragOver}
                            handleDrop={handleDrop}
                        />
                    )}
                </div>
                <div className="flex min-h-7 shrink-0 items-center gap-2">
                    <div className="flex min-w-0 flex-1 items-center gap-2">
                        <Pagination
                            currentPage={paginationInfo.currentPage}
                            totalPages={paginationInfo.pages}
                            itemsPerPage={paginationInfo.pageSize}
                            onPageChange={handlePageChange}
                            onItemsPerPageChange={handlePageSizeChange}
                            totalItems={paginationInfo.count}
                        />
                        <Svg
                            className="block translate-y-px text-base-700"
                            name="refresh"
                            tooltip="Refrescar"
                            onClick={() => refresh()}
                        />
                        <ColumnManager
                            columns={columns}
                            columnOrder={columnOrder}
                            onReorder={setColumnOrder}
                            onToggleColumn={updateColumnVisibility}
                            onSaveColumns={saveColumns}
                        />
                    </div>
                </div>
            </div>

            <ResumenAlmacenBolsas summary={summary} loading={loading} error={error} />
        </div>
    );
}
