import { useCallback, useEffect, useMemo, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';

import { actions } from 'store/slices';
import { Estatus } from './Estatus';
import { getSolicitudColumns } from './SolicitudColumns';
import { itemCatalogToOptions, toOptions } from './helpers';
import { ModalCancelarSolicitud } from './ModalCancelarSolicitud';
import { ModalDetalleSolicitud } from './ModalDetalleSolicitud';
import { ModalEventosAdversosSolicitud } from './ModalEventosAdversosSolicitud';
import { ModalProcesamientoEspecializado } from './ModalProcesamientoEspecializado';
import { ModalSolicitud } from './ModalSolicitud';
import { ModalTransfusion } from './transfuciones/ModalTransfusion';
import { useColumnManager } from 'utils/hooks/useColumnManager';
import { useDebounce } from 'src/utils/hooks/useDebounce_';
import { useGetCatalogosDependiente } from 'utils/hooks/catalogos/useGetCatalogosDependientes';
import BuscadorConFiltros from 'src/shared/catalogos/BuscadorConFiltros';
import ColumnManager from 'components/ColumnManager';
import { toColumnPreferences } from 'utils/mappers/baseCatalogs';
import ModalCompatibilidades from './compatibilidades';
import { Pagination } from 'components/Pagination';
import { Table } from 'components/Table';
import type { _SolicitudCreateRequest, _SolicitudRow } from 'models/dashboard/solicitud';
import type {
    _SolicitudProcesamientoCreateRequest,
    _SolicitudProcesamientoDetalleDeleteRequest,
    _SolicitudProcesamientoIniciarProcesoRequest,
    _SolicitudProcesamientoProcesarRequest,
    _SolicitudProcesamientoRechazarRequest,
    _SolicitudProcesamientoValidarRequest,
} from 'models/dashboard/solicitudProcesamientoEspecializado';
import type { AppDispatch, RootState } from 'store/index';
import { SkeletonTable } from 'components/Skeleton';
import { Svg } from 'components/Svg';

type _ModalName =
    | 'create'
    | 'view'
    | 'cancel'
    | 'transfusion'
    | 'transfusiones'
    | 'transfusionesView'
    | 'eventos'
    | 'procesamiento'
    | 'compatibilidades'
    | null;

const SKELETON_MAX_ROWS = 10;

export default function SolicitudDashboardPage() {
    const dispatch = useDispatch<AppDispatch>();
    const solicitudState = useSelector((state: RootState) => state.dashboard.solicitud);
    const procesamientoState = useSelector(
        (state: RootState) => state.dashboard.solicitudProcesamientoEspecializado,
    );
    const authUser = useSelector((state: RootState) => state.auth.log.user.usuario);
    const unidadMedica = useSelector((state: RootState) => state.auth.log.unidadMedica);
    const { pacienteCombo } = useSelector(
        (state: RootState) => state.administracion.catalogos.pacienteReducer,
    );
    const { medicoCombo } = useSelector(
        (state: RootState) => state.administracion.catalogos.medicoReducer,
    );
    const { especialidadesCombo } = useSelector(
        (state: RootState) => state.administracion.catalogos.especialidadesReducer,
    );
    const { componentes } = useSelector(
        (state: RootState) => state.administracion.catalogos.componenteReducer,
    );
    const { sexoCombo } = useSelector(
        (state: RootState) => state.administracion.catalogos.sexoReducer,
    );
    const { tipoDerechoHabienteCombo } = useSelector(
        (state: RootState) => state.administracion.catalogos.tipoDerechoHabienteReducer,
    );
    const { grupoSanguineoCombo } = useSelector(
        (state: RootState) => state.administracion.catalogos.grupoSanguineoReducer,
    );
    const { grupoRhCombo } = useSelector(
        (state: RootState) => state.administracion.catalogos.grupoRHReducer,
    );

    const [search, setSearch] = useState('');
    const [fechaInicio, setFechaInicio] = useState<Date | null>(() => {
        const d = new Date();
        d.setHours(0, 0, 0, 0);
        return d;
    });
    const [fechaFin, setFechaFin] = useState<Date | null>(null);
    const [modal, setModal] = useState<_ModalName>(null);
    const [selected, setSelected] = useState<_SolicitudRow | null>(null);
    const [diagnosticoSearch, setDiagnosticoSearch] = useState('');

    useGetCatalogosDependiente({
        context: 'Solicitudes',
        selector: (state) => state.dashboard.solicitud,
        catalogosDependientes: {
            Paciente: pacienteCombo,
            Medico: medicoCombo,
            Especialidad: especialidadesCombo,
            Componente: componentes,
            Sexo: sexoCombo,
            TipoDerechoHabiente: tipoDerechoHabienteCombo,
            GrupoSanguineo: grupoSanguineoCombo,
            GrupoRH: grupoRhCombo,
        },
        actions: {
            getCatalogDependencies: actions.dashboard.solicitud.getCatalogDependencies,
            getCatalogDependenciesValidation:
                actions.dashboard.solicitud.getCatalogDependenciesValidation,
            getCatalogs: actions.dashboard.solicitud.getCatalogs,
        },
    });

    const debouncedSearch = useDebounce(search, 400);

    const requestSearch = useCallback(
        (page = 1, pageSize = solicitudState.response.data.info.pageSize) =>
            dispatch(
                actions.dashboard.solicitud.search({
                    page,
                    pageSize,
                    paciente: debouncedSearch,
                    fechaInicio: fechaInicio?.toISOString() ?? undefined,
                    fechaFin: fechaFin?.toISOString() ?? undefined,
                }),
            ),
        [
            dispatch,
            debouncedSearch,
            fechaInicio,
            fechaFin,
            solicitudState.response.data.info.pageSize,
        ],
    );

    useEffect(() => {
        dispatch(actions.dashboard.solicitud.getSolicitudCatalogos());
    }, [dispatch]);

    // Búsqueda: al montar y cada vez que cambian los filtros
    useEffect(() => {
        requestSearch(1);
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [debouncedSearch, fechaInicio, fechaFin]);

    useEffect(() => {
        const timeout = window.setTimeout(
            () => dispatch(actions.dashboard.solicitud.searchDiagnosticos(diagnosticoSearch)),
            300,
        );
        return () => window.clearTimeout(timeout);
    }, [diagnosticoSearch, dispatch]);

    useEffect(() => {
        const mutation = solicitudState.lastMutation;
        if (!mutation) return;
        if (
            (mutation === 'crear' && modal === 'create') ||
            (mutation === 'cancelar' && modal === 'cancel') ||
            (mutation === 'transfundir' && modal === 'transfusion') ||
            (mutation === 'guardarFragmentacion' && modal === 'transfusiones') ||
            (mutation === 'eventosAdversos' && modal === 'eventos')
        ) {
            setModal(null);
        }
        dispatch(actions.dashboard.solicitud.clearMutation());
    }, [dispatch, modal, solicitudState.lastMutation]);

    useEffect(() => {
        if (!procesamientoState.lastCreated) return;
        dispatch(actions.dashboard.solicitudProcesamientoEspecializado.clearMutation());
    }, [dispatch, procesamientoState.lastCreated]);

    useEffect(() => {
        if (!procesamientoState.lastDeleted) return;
        dispatch(actions.dashboard.solicitudProcesamientoEspecializado.clearMutation());
    }, [dispatch, procesamientoState.lastDeleted]);

    const loggedUserName = useMemo(
        () =>
            [authUser?.nombre, authUser?.apPaterno, authUser?.apMaterno]
                .filter(Boolean)
                .join(' ')
                .trim(),
        [authUser],
    );

    const open = useMemo(
        () => (name: Exclude<_ModalName, 'create' | null>, row: _SolicitudRow) => {
            setSelected(row);
            setModal(name);
            if (name === 'eventos') {
                dispatch(actions.dashboard.solicitud.getTransfusionUnits(row.solicitudId));
            }
            if (name === 'procesamiento') {
                dispatch(actions.dashboard.solicitudProcesamientoEspecializado.getCatalogos());
                dispatch(
                    actions.dashboard.solicitudProcesamientoEspecializado.getBySolicitud(
                        row.solicitudId,
                    ),
                );
            }
        },
        [dispatch],
    );

    const columns = useMemo(
        () =>
            getSolicitudColumns(solicitudState.orderColumns, {
                view: (row) => open('view', row),
                imprimirReporte: (row) =>
                    dispatch(actions.dashboard.solicitud.imprimirReporte(row.solicitudId)),
                visualizarReporte: (row) =>
                    dispatch(actions.dashboard.solicitud.visualizarReporte(row.solicitudId)),
                cancel: (row) => open('cancel', row),
                transfusiones: (row) => open('transfusiones', row),
                transfusionesView: (row) => open('transfusionesView', row),
                eventosAdversos: (row) => open('eventos', row),
                ordenes: (row) => dispatch(actions.dashboard.solicitud.getOrdenesLaboratorio(row)),
                procesamiento: (row) => open('procesamiento', row),
                compatibilidades: (row) => open('compatibilidades', row),
                reprint: (row) =>
                    dispatch(actions.dashboard.solicitud.imprimirEtiquetas(row.solicitudId)),
            }, solicitudState.impresionesEnProceso),
        [dispatch, solicitudState.orderColumns, solicitudState.impresionesEnProceso, open],
    );
    const {
        columnOrder,
        setColumnOrder,
        handleManagerDragStart,
        handleManagerDragOver,
        handleDrop,
    } = useColumnManager(columns);

    const info = solicitudState.response.data.info;
    const loading = solicitudState.loading;
    const columnasVisibles = Math.max(
        solicitudState.orderColumns.filter((column) => column.visible).length,
        1,
    );
    const filasSkeleton = Math.min(info.pageSize || SKELETON_MAX_ROWS, SKELETON_MAX_ROWS);
    const domainCatalogs = solicitudState.catalogos;
    const close = () => setModal(null);
    const handleCreate = (data: _SolicitudCreateRequest) =>
        dispatch(actions.dashboard.solicitud.create(data));
    const handleProcesamiento = (data: _SolicitudProcesamientoCreateRequest) =>
        dispatch(actions.dashboard.solicitudProcesamientoEspecializado.create(data));
    const handleDeleteProcesamientoDetalle = (data: _SolicitudProcesamientoDetalleDeleteRequest) =>
        dispatch(actions.dashboard.solicitudProcesamientoEspecializado.deleteDetalle(data));
    const handleValidarProcesamiento = (data: _SolicitudProcesamientoValidarRequest) =>
        dispatch(actions.dashboard.solicitudProcesamientoEspecializado.validar(data));
    const handleRechazarProcesamiento = (data: _SolicitudProcesamientoRechazarRequest) =>
        dispatch(actions.dashboard.solicitudProcesamientoEspecializado.rechazar(data));
    const handleIniciarProceso = (data: _SolicitudProcesamientoIniciarProcesoRequest) =>
        dispatch(actions.dashboard.solicitudProcesamientoEspecializado.iniciarProceso(data));
    const handleProcesar = (data: _SolicitudProcesamientoProcesarRequest) =>
        dispatch(actions.dashboard.solicitudProcesamientoEspecializado.procesar(data));

    return (
        <div className="flex flex-1 h-full flex-col gap-2 relative">
            <div className="flex gap-2 rounded-sm shadow-xs pb-2">
                <BuscadorConFiltros
                    filtros={[
                        {
                            label: 'Buscar',
                            name: 'search',
                            onChange: (e) => setSearch(e.target.value),
                            placeholder: 'Realizar busqueda...',
                            value: search,
                            width: 360,
                            type: 'input',
                        },
                        {
                            label: 'Fecha inicio',
                            name: 'fechaInicio',
                            onChange: (date: Date | null) => setFechaInicio(date),
                            value: fechaInicio,
                            type: 'date',
                        },
                        {
                            label: 'Fecha final',
                            name: 'fechaFin',
                            onChange: (date: Date | null) => setFechaFin(date),
                            value: fechaFin,
                            type: 'date',
                        },
                    ]}
                />
                <Svg
                    className="text-base-700 bg-base-200 rounded-md p-1 hover:cursor-pointer"
                    fill="currentColor"
                    name="add"
                    onClick={() => setModal('create')}
                    size={44}
                />
            </div>
            <Estatus />
            <div className="min-h-0 flex-1 rounded-sm bg-white shadow">
                {loading.search ? (
                    <SkeletonTable columns={columnasVisibles} rows={filasSkeleton} />
                ) : (
                    <Table
                        data={solicitudState.response.data.results}
                        columns={columns}
                        customOrder={columnOrder}
                        handleManagerDragStart={handleManagerDragStart}
                        handleManagerDragOver={handleManagerDragOver}
                        handleDrop={handleDrop}
                        defaultWidth="180px"
                    />
                )}
            </div>
            <div className="flex items-center gap-2">
                <Pagination
                    currentPage={info.currentPage}
                    totalPages={Math.max(info.pages, 1)}
                    itemsPerPage={info.pageSize}
                    totalItems={info.count}
                    onPageChange={(page) => requestSearch(page, info.pageSize)}
                    onItemsPerPageChange={(pageSize) => requestSearch(1, pageSize)}
                />
                <Svg
                    className="text-base-700"
                    name="refresh"
                    tooltip="Refrescar"
                    onClick={() => requestSearch(info.currentPage, info.pageSize)}
                />
                <ColumnManager
                    columns={columns}
                    columnOrder={columnOrder}
                    onReorder={setColumnOrder}
                    onSaveColumns={(updatedColumns) => {
                        const preferences = toColumnPreferences(updatedColumns);
                        if (preferences.length > 0) {
                            dispatch(actions.dashboard.solicitud.saveOrderColumns(preferences));
                        }
                    }}
                    onToggleColumn={(column, visible) => {
                        const id = column.vistaColumnaId;
                        if (typeof id === 'number' && Number.isInteger(id)) {
                            dispatch(
                                actions.dashboard.solicitud.updateOrderColumnsVisibility({
                                    id,
                                    visible,
                                }),
                            );
                        }
                    }}
                />
            </div>
            <ModalDetalleSolicitud isOpen={modal === 'view'} onClose={close} solicitud={selected} />
            <ModalCancelarSolicitud
                isOpen={modal === 'cancel'}
                onClose={close}
                solicitud={selected}
                saving={solicitudState.loading.cancelar}
                onSubmit={(motivoCancelacion) =>
                    selected &&
                    dispatch(
                        actions.dashboard.solicitud.cancel({
                            solicitudId: selected.solicitudId,
                            motivoCancelacion,
                        }),
                    )
                }
            />
            {(modal === 'transfusiones' || modal === 'transfusionesView') && (
                <ModalTransfusion
                    isOpen
                    onClose={close}
                    readOnly={modal === 'transfusionesView'}
                    clave={selected?.folio ?? ''}
                    paciente={selected?.paciente ?? ''}
                    transportista={loggedUserName}
                    grupoSanguineoFk={selected?.grupoSanguineoFk ?? undefined}
                    grupoRHFk={selected?.grupoRhFk ?? undefined}
                    solicitudId={selected!.solicitudId}
                    modo={modal === 'transfusiones' ? 'captura' : 'consulta'}
                />
            )}
            <ModalEventosAdversosSolicitud
                eventoOptions={itemCatalogToOptions(domainCatalogs.eventosAdversos)}
                isOpen={modal === 'eventos'}
                loading={solicitudState.loading.transfusionUnits}
                onClose={close}
                onSubmit={(request) =>
                    dispatch(actions.dashboard.solicitud.saveEventosAdversos(request))
                }
                saving={solicitudState.loading.eventosAdversos}
                solicitud={selected}
                units={solicitudState.transfusionUnits}
            />
            <ModalProcesamientoEspecializado
                catalogos={procesamientoState.catalogos}
                componenteOptions={toOptions(componentes)}
                grupoRhOptions={toOptions(grupoRhCombo)}
                grupoSanguineoOptions={toOptions(grupoSanguineoCombo)}
                isOpen={modal === 'procesamiento'}
                list={procesamientoState.listBySolicitud}
                loading={procesamientoState.loading.catalogos || procesamientoState.loading.list}
                medicoOptions={toOptions(medicoCombo)}
                onClose={close}
                onDeleteDetalle={handleDeleteProcesamientoDetalle}
                onIniciarProceso={handleIniciarProceso}
                onProcesar={handleProcesar}
                onRechazar={handleRechazarProcesamiento}
                onSubmit={handleProcesamiento}
                onValidar={handleValidarProcesamiento}
                saving={procesamientoState.loading.mutation}
                solicitud={selected}
                unidadMedica={[unidadMedica?.clave, unidadMedica?.descripcion]
                    .filter(Boolean)
                    .join(' - ')}
            />
            <ModalSolicitud
                isOpen={modal === 'create'}
                onCancel={close}
                onSubmit={handleCreate}
                saving={solicitudState.loading.crear}
                medicoOptions={toOptions(medicoCombo)}
                servicioOptions={toOptions(especialidadesCombo)}
                componenteOptions={toOptions(componentes)}
                prioridadOptions={itemCatalogToOptions(domainCatalogs.prioridades)}
                estadoOptions={itemCatalogToOptions(domainCatalogs.estados)}
                diagnosticoOptions={itemCatalogToOptions(solicitudState.diagnosticos)}
                diagnosticoLoading={solicitudState.loading.diagnosticos}
                onDiagnosticoSearch={setDiagnosticoSearch}
            />
            <ModalCompatibilidades
                isOpen={modal === 'compatibilidades'}
                onClose={close}
                solicitud={selected}
            />
        </div>
    );
}
