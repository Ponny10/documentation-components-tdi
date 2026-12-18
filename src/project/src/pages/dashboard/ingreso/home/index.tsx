import { lazy, Suspense, useCallback, useEffect, useMemo, useState } from 'react';

import { format } from 'date-fns';
import { useDispatch, useSelector } from 'react-redux';

/* import ReprintLabelsModal from 'components/ReprintLabelsModal'; */
import { actions } from 'store/slices';
import { EstatusIngreso } from 'src/shared/bancoDeSangre/EstatusIngreso';
import { getNumericId, printLabelsInBackground } from 'utils/printLabels';
import { IngresoColumns } from './ingresoColumns';
import { IngresoFilters } from './ingresoFilters';
import { ingresoRequest } from 'store/sagas/dashboard/ingreso/ingresoRequest';
import { requestApi } from 'utils/requestAPI';
import { useColumnManager } from 'src/utils/hooks/useColumnManager';
import { useDebounce } from 'src/utils/hooks/useDebounce';
import { useGetCatalogosDependiente } from 'src/utils/hooks/catalogos/useGetCatalogosDependientes';
import BolsaModal from './BolsaModal';
import Button from 'components/Button';
import { Svg } from 'components/Svg';
import ColumnManager from 'components/ColumnManager';
import { toColumnPreferences } from 'utils/mappers/baseCatalogs';
import FenotipoAnticuerpoModal from './FenotipoAnticuerpoModal';
import Modal from 'components/Modal';
import { Pagination } from 'components/Pagination';
import { Table } from 'components/Table';
import { Text } from 'components/Text';
import type { _BolsaDashboard, _IngresoDashboard, _IngresoFilters } from 'models/dashboard/ingreso';
import type { _FenotipoAnticuerpo } from 'models/dashboard/ingreso/fenotipoAnticuerpo';
import type { _HistoriaClinicaParams } from 'models/historiaClinica';
import type { _ResponseIngreso } from 'models/dashboard/ingreso/FormIngreso';
import type { AppDispatch } from 'store/index';
import type { RootState } from 'store/index';
import {
    ReprintLabelsModal,
    type _ReprintLabelModalProps,
} from 'src/shared/general/ReprintLabelsModal';
import { SkeletonTable } from 'components/Skeleton';

const CuestionarioAutoexclusionModal = lazy(() => import('./CuestionarioAutoexclusionModal'));

export const IngresoPage = () => {
    const dispatch = useDispatch<AppDispatch>();

    const [showCancelModal, setShowCancelModal] = useState(false);
    const [showCloseDonationEventModal, setShowCloseDonationEventModal] = useState(false);
    const [showFenotipoModal, setShowFenotipoModal] = useState(false);
    const [showBolsaModal, setShowBolsaModal] = useState(false);
    const [showReprintLabelModal, setShowReprintLabelModal] =
        useState<_ReprintLabelModalProps | null>(null);
    const [cancelReason, setCancelReason] = useState('');
    const [selectedIngresoToCancel, setSelectedIngresoToCancel] =
        useState<_IngresoDashboard | null>(null);
    const [selectedIngresoToCloseDonationEvent, setSelectedIngresoToCloseDonationEvent] =
        useState<_IngresoDashboard | null>(null);
    const [selectedIngresoFenotipo, setSelectedIngresoFenotipo] =
        useState<_IngresoDashboard | null>(null);
    const [selectedIngresoBolsa, setSelectedIngresoBolsa] = useState<_IngresoDashboard | null>(
        null,
    );
    const [selectedIngresoCuestionario, setSelectedIngresoCuestionario] =
        useState<_IngresoDashboard | null>(null);
    const [fenotipoAnticuerpo, setFenotipoAnticuerpo] = useState<_FenotipoAnticuerpo | null>(null);
    const [fenotipoLoading, setFenotipoLoading] = useState(false);
    const [bolsaLoading, setBolsaLoading] = useState(false);
    const [bolsaData, setBolsaData] = useState<_BolsaDashboard | null>(null);
    const [fenotipoOptions, setFenotipoOptions] = useState<_ItemCatalog[]>([]);
    const [tecnicaOptions, setTecnicaOptions] = useState<_ItemCatalog[]>([]);
    const [eventoAdversoOptions, setEventoAdversoOptions] = useState<_ItemCatalog[]>([]);
    const [tipoBolsaOptions, setTipoBolsaOptions] = useState<_ItemCatalog[]>([]);

    const catalogos = (state: RootState) => state.administracion.catalogos;

    const { sexoCombo } = useSelector((state: RootState) => catalogos(state).sexoReducer);
    const { tipoDerechoHabienteCombo } = useSelector(
        (state: RootState) => catalogos(state).tipoDerechoHabienteReducer,
    );
    const { grupoSanguineoCombo } = useSelector(
        (state: RootState) => catalogos(state).grupoSanguineoReducer,
    );
    const { grupoRhCombo } = useSelector((state: RootState) => catalogos(state).grupoRHReducer);
    const { documentosCombo } = useSelector(
        (state: RootState) => catalogos(state).documentosReducer,
    );
    const { estadosCivilesCombo } = useSelector(
        (state: RootState) => catalogos(state).estadosCivilReducer,
    );
    const { escolaridadesCombo } = useSelector(
        (state: RootState) => catalogos(state).escolaridadReducer,
    );
    const { religionesCombo } = useSelector(
        (state: RootState) => catalogos(state).religionesReducer,
    );
    const { ocupacionesCombo } = useSelector(
        (state: RootState) => catalogos(state).ocupacionReducer,
    );
    const { unidadMedicaCombo } = useSelector(
        (state: RootState) => catalogos(state).unidadMedicaReducer,
    );
    const { tipoExtraccionCombo } = useSelector(
        (state: RootState) => catalogos(state).tipoExtraccionReducer,
    );
    const { tipoDonacionCombo } = useSelector(
        (state: RootState) => catalogos(state).tipoDonacionReducer,
    );
    const { parentescosCombo } = useSelector(
        (state: RootState) => catalogos(state).parentescoReducer,
    );
    const { tipoUsoTerapeuticoCombo } = useSelector(
        (state: RootState) => catalogos(state).tipoUsoTerapeuticoReducer,
    );
    const { anticoagulanteCombo } = useSelector(
        (state: RootState) => catalogos(state).anticoagulanteReducer,
    );
    const { convenioCombo } = useSelector((state: RootState) => catalogos(state).convenioReducer);
    const { procedenciaCombo } = useSelector(
        (state: RootState) => catalogos(state).procedenciaReducer,
    );
    const { paisCombo } = useSelector((state: RootState) => catalogos(state).paisReducer);
    const { estadoCombo } = useSelector((state: RootState) => catalogos(state).estadoReducer);
    const { municipioCombo } = useSelector((state: RootState) => catalogos(state).municipioReducer);
    const { localidadesCombo } = useSelector(
        (state: RootState) => catalogos(state).localidadReducer,
    );
    const { results } = useSelector(
        (state: RootState) => state.dashboard.ingreso.ingreso.response.data,
    );
    const { orderColumns, reportsAvailables, loading } = useSelector(
        (state: RootState) => state.dashboard.ingreso.ingreso,
    );
    const { pageSize, currentPage, pages, count } = useSelector(
        (state: RootState) => state.dashboard.ingreso.ingreso.response.data.info,
    );

    const [filters, setFilters] = useState<_IngresoFilters>(() => ({
        fechaInicio: new Date(),
        fechaFin: null,
        search: '',
        abo: '',
        rh: '',
    }));

    useGetCatalogosDependiente({
        context: 'FormIngreso',
        selector: (state) => state.dashboard.ingreso.formIngreso,
        catalogosDependientes: {
            Sexo: sexoCombo,
            TipoDerechoHabiente: tipoDerechoHabienteCombo,
            GrupoSanguineo: grupoSanguineoCombo,
            GrupoRH: grupoRhCombo,
            Documento: documentosCombo,
            EstadoCivil: estadosCivilesCombo,
            Escolaridad: escolaridadesCombo,
            Religion: religionesCombo,
            Ocupacion: ocupacionesCombo,
            UnidadMedica: unidadMedicaCombo,
            TipoExtraccion: tipoExtraccionCombo,
            TipoDonacion: tipoDonacionCombo,
            Parentesco: parentescosCombo,
            UsoTerapeutico: tipoUsoTerapeuticoCombo,
            Convenio: convenioCombo,
            Procedencia: procedenciaCombo,
            Pais: paisCombo,
            Estado: estadoCombo,
            Municipio: municipioCombo,
            Localidad: localidadesCombo,
        },
        actions: {
            getCatalogDependencies: actions.dashboard.ingreso.formIngreso.getCatalogDependencies,
            getCatalogDependenciesValidation:
                actions.dashboard.ingreso.formIngreso.getCatalogDependenciesValidation,
            getCatalogs: actions.dashboard.ingreso.formIngreso.getCatalogs,
        },
    });

    const pageSizeOptions = [10, 20, 50, 100];

    const searchUser = useCallback(
        (params: _IngresoFilters & { currentPage: number; pageSize: number }) => {
            dispatch(
                actions.dashboard.ingreso.ingreso.getIngresos({
                    ...params,
                    page: Math.max(params.currentPage || 1, 1),
                    pageSize: params.pageSize,
                    fechaInicio: params.fechaInicio ? format(params.fechaInicio, 'yyyy-MM-dd') : null,
                    fechaFin: params.fechaFin ? params.fechaFin.toISOString() : null,
                    search: params.search,
                }),
            );
        },
        [dispatch],
    );

    const { debounced } = useDebounce(searchUser, 300);

    const fetchTipoFenotipos = async () => {
        const response = await fetchCatalog('api/TipoFenotipo/Combo');
        if (response.length > 0) {
            setFenotipoOptions(response);
        }
    };

    const fetchFenotipoTecnicas = async () => {
        const response = await fetchCatalog('api/FenotipoTecnica/Combo');
        if (response.length > 0) {
            setTecnicaOptions(response);
        }
    };

    const fetchEventosAdversos = async () => {
        const response = await fetchCatalog('api/EventoAdverso/Combo');
        setEventoAdversoOptions(response);
    };

    const fetchTiposBolsa = async () => {
        const response = await fetchCatalog('api/TipoBolsa/Combo');
        setTipoBolsaOptions(response);
    };

    const fetchCatalog = async (target: string): Promise<_ItemCatalog[]> => {
        const response = await requestApi<_ItemCatalog[]>({
            method: 'GET',
            target,
        });

        return response.success ? response.data : [];
    };

    const handleFilterChange = (key: keyof _IngresoFilters, value: any) => {
        setFilters((prev) => ({
            ...prev,
            [key]: value,
        }));
    };

    const handlePageChange = (newPage: number) => {
        dispatch(actions.dashboard.ingreso.ingreso.setCurrentPage(newPage));
    };

    const handleItemsPerPageChange = (newSize: number) => {
        dispatch(actions.dashboard.ingreso.ingreso.setPageSize(newSize));
        dispatch(actions.dashboard.ingreso.ingreso.setCurrentPage(1));
    };

    const handleAgregarIngreso = () => {
        dispatch(actions.dashboard.ingreso.donadorBlobIngreso.resetDonadorBlob());

        dispatch(actions.dashboard.ingreso.formIngreso.resetIngreso());

        dispatch(
            actions.dashboard.tabs.addTab({
                path: 'inicio/agregarIngreso',
                label: 'Nuevo ingreso',
            }),
        );

        dispatch(actions.dashboard.tabs.closeTab('inicio/editarIngreso'));
    };

    const normalizeHistoriaStatus = (value?: string | null) =>
        (value ?? '')
            .normalize('NFD')
            .replace(/[\u0300-\u036f]/g, '')
            .toLowerCase();

    const isHistoriaClinicaReadOnly = (row: _IngresoDashboard, response: _ResponseIngreso) => {
        const ingreso = response.ingreso as unknown as Record<string, unknown>;
        const estatusIngresoFk = Number(ingreso.estatusIngresoFk ?? 0);
        const motivoRechazoFk = Number(ingreso.motivoRechazoFk ?? row.motivoRechazoFk ?? 0);
        const statusText = [
            row.estatusDonacion,
            row.estatusDonador,
            row.estatusBolsa,
            row.motivoRechazo,
            row.comentarios,
            String(ingreso.estatusIngreso ?? ''),
            String(ingreso.estatus ?? ''),
        ]
            .map((value) => normalizeHistoriaStatus(value))
            .join(' ');

        return (
            row.bolsaDescartada === true ||
            estatusIngresoFk === 4 ||
            estatusIngresoFk === 5 ||
            estatusIngresoFk === 6 ||
            motivoRechazoFk > 0 ||
            statusText.includes('acept') ||
            statusText.includes('rechaz') ||
            statusText.includes('descart') ||
            statusText.includes('cancel')
        );
    };

    const buildHistoriaClinicaParams = (
        response: _ResponseIngreso,
        row: _IngresoDashboard,
    ): _HistoriaClinicaParams => ({
        codigoPostal: response.donador.codigoPostal ?? '',
        domicilio:
            `${response.donador.calle ?? ''} ${response.donador.numExt ?? ''} ${response.donador.numInt ?? ''}`.trim(),
        escolaridad: response.donador.escolaridad ?? '',
        estadoCivil: response.donador.estadoCivil ?? '',
        fecha: response.ingreso.fechaCreo ? new Date(response.ingreso.fechaCreo) : new Date(),
        fechaNacimiento: response.donador.fechaNacimiento
            ? new Date(response.donador.fechaNacimiento)
            : new Date(),
        fullNamePredonador:
            `${response.donador.apPaterno ?? ''} ${response.donador.apMaterno ?? ''} ${response.donador.nombre ?? ''}`.trim(),
        hora: response.ingreso.fechaCreo
            ? new Date(response.ingreso.fechaCreo).toLocaleTimeString('es-MX', {
                  hour: '2-digit',
                  minute: '2-digit',
              })
            : '',
        ingresoId: response.ingreso.ingresoId,
        ocupacion: response.donador.ocupacion ?? '',
        readOnly: isHistoriaClinicaReadOnly(row, response),
        readOnlyReason: 'La historia clinica se encuentra en modo consulta.',
    });

    const handleEditIngreso = async (row: _IngresoDashboard) => {
        const response = await ingresoRequest.canEditIngreso();
        if (!response.success || !response.data?.canEdit) {
            dispatch(
                actions.general.setToast({
                    id: Date.now(),
                    message: response.success
                        ? 'No tiene permiso para editar ingresos.'
                        : (response.errors?.[0]?.message ??
                          'No fue posible validar el permiso para editar ingresos.'),
                    type: 'warning',
                }),
            );
            return;
        }

        dispatch(
            actions.dashboard.tabs.addTab({
                path: `inicio/editarIngreso`,
                label: 'Editar ingreso',
                params: { idIngreso: row.ingresoId },
            }),
        );
        dispatch(actions.dashboard.tabs.closeTab('inicio/agregarIngreso'));
    };

    const handleOpenHistoriaClinica = async (row: _IngresoDashboard) => {
        const response = await ingresoRequest.getIngresoById(row.ingresoId);

        if (!response.success) {
            dispatch(
                actions.general.setToast({
                    id: Date.now(),
                    message: response.errors[0].message,
                    type: 'error',
                }),
            );
            return;
        }

        dispatch(
            actions.dashboard.tabs.addTab({
                path: 'inicio/historiaClinica',
                label: 'Historia clínica',
                params: buildHistoriaClinicaParams(response.data, row),
            }),
        );
    };

    const handleOpenOrdenesLaboratorio = (row: _IngresoDashboard) => {
        dispatch(
            actions.laboratorio.ordenesMultiples.setFilters({
                folio: '',
                ingreso: row.clave ?? '',
                paciente: '',
                unidadMedicaId: 0,
                tipoOrdenId: 0,
                estudioId: 0,
                fechaCreoInicio: null,
                fechaCreoFin: null,
            }),
        );
        dispatch(actions.laboratorio.ordenesMultiples.setCurrentPage(1));
        dispatch(actions.dashboard.tabs.addTab({ path: 'laboratorio', label: 'Laboratorio' }));
        dispatch(actions.dashboard.tabs.setActiveTab('laboratorio'));
    };

    const handleOpenOrdenBolsas = (row: _IngresoDashboard) => {
        console.log('handleOpenOrdenBolsas', row);
        dispatch(
            actions.laboratorio.ordenesMultiples.setFilters({
                folio: '',
                ingreso: '',
                paciente: '',
                bolsaClave: row.bolsa ?? '',
                unidadMedicaId: 0,
                tipoOrdenId: 0,
                estudioId: 0,
                fechaCreoInicio: null,
                fechaCreoFin: null,
            }),
        );
        dispatch(actions.laboratorio.ordenesMultiples.setCurrentPage(1));
        dispatch(actions.dashboard.tabs.addTab({ path: 'laboratorio', label: 'Laboratorio' }));
        dispatch(actions.dashboard.tabs.setActiveTab('laboratorio'));
    };

    const handleOpenReprintIngreso = (row: _IngresoDashboard) => {
        setShowReprintLabelModal({
            getListReports: (id) =>
                dispatch(actions.dashboard.ingreso.ingreso.getReportsAvailables(id)),
            id: row.ingresoId,
            isOpen: true,
            onCloseModal: () => setShowReprintLabelModal(null),
            titleModal: 'Reimprimir ingreso',
            setPrintReports: (id?: number, reports?: string[]) =>
                dispatch(
                    actions.dashboard.ingreso.ingreso.reprintLabelsIngreso({
                        ingresoid: id!,
                        reportes: reports!,
                    }),
                ),
        });
    };

    const handleOpenReprintDonador = (row: _IngresoDashboard) => {
        if (!row.bolsaId) {
            dispatch(
                actions.general.setToast({
                    id: crypto.randomUUID(),
                    message:
                        'El ingreso seleccionado no tiene bolsa para reimprimir etiquetas de donador.',
                    type: 'warning',
                }),
            );
            return;
        }

        if (row.bolsa) {
            setShowReprintLabelModal({
                getListReports: (id) =>
                    dispatch(actions.dashboard.ingreso.ingreso.getDonadorReportsAvailables(id!)),
                id: row.bolsaId,
                isOpen: true,
                onCloseModal: () => setShowReprintLabelModal(null),
                titleModal: 'Reimprimir donador',
                setPrintReports: (id?: number, reports?: string[]) =>
                    dispatch(
                        actions.dashboard.ingreso.ingreso.reprintLabelsDonador({
                            idBolsa: id!,
                            reportes: reports!,
                        }),
                    ),
            });
        }
    };

    const handleGenerateBolsa = async (row: _IngresoDashboard) => {
        const response = await ingresoRequest.generarBolsa(row.ingresoId);

        if (!response.success) {
            dispatch(
                actions.general.setToast({
                    id: crypto.randomUUID(),
                    message: response.errors[0].message,
                    type: 'error',
                }),
            );
            return;
        }

        dispatch(
            actions.general.setToast({
                id: crypto.randomUUID(),
                message: 'Bolsa generada correctamente.',
                type: 'success',
            }),
        );
        const bolsaId = getNumericId(response.data, ['bolsaId', 'BolsaId']);
        printLabelsInBackground(dispatch, 'donador', bolsaId);
        debounced({ ...filters, currentPage, pageSize });
    };

    const handleOpenCancelIngreso = (row: _IngresoDashboard) => {
        setSelectedIngresoToCancel(row);
        setCancelReason('');
        setShowCancelModal(true);
    };

    const handleOpenCloseDonationEvent = (row: _IngresoDashboard) => {
        setSelectedIngresoToCloseDonationEvent(row);
        setShowCloseDonationEventModal(true);
    };

    const handleOpenFenotiposAnticuerpos = async (row: _IngresoDashboard) => {
        setSelectedIngresoFenotipo(row);
        setFenotipoLoading(true);
        setShowFenotipoModal(true);

        const response = await ingresoRequest.getFenotipoAnticuerpo(row.ingresoId);

        if (!response.success) {
            dispatch(
                actions.general.setToast({
                    id: crypto.randomUUID(),
                    message:
                        response.errors?.[0]?.message ??
                        'No fue posible cargar fenotipos y anticuerpos.',
                    type: 'error',
                }),
            );
            setShowFenotipoModal(false);
            setSelectedIngresoFenotipo(null);
            setFenotipoLoading(false);
            return;
        }

        setFenotipoAnticuerpo(response.data);
        setFenotipoLoading(false);
    };

    const handleOpenEditBolsa = async (row: _IngresoDashboard) => {
        if (!row.bolsaId) {
            dispatch(
                actions.general.setToast({
                    id: crypto.randomUUID(),
                    message: 'El ingreso seleccionado no tiene una bolsa generada.',
                    type: 'warning',
                }),
            );
            return;
        }

        setSelectedIngresoBolsa(row);
        setBolsaLoading(true);
        setShowBolsaModal(true);

        const response = await ingresoRequest.getBolsaById(row.bolsaId);

        if (!response.success) {
            dispatch(
                actions.general.setToast({
                    id: crypto.randomUUID(),
                    message: response.errors?.[0]?.message ?? 'No fue posible cargar la bolsa.',
                    type: 'error',
                }),
            );
            setShowBolsaModal(false);
            setSelectedIngresoBolsa(null);
            setBolsaData(null);
            setBolsaLoading(false);
            return;
        }

        setBolsaData(response.data);
        setBolsaLoading(false);
    };

    const handleConfirmCancelIngreso = async () => {
        if (!selectedIngresoToCancel) {
            return;
        }

        if (!cancelReason.trim()) {
            dispatch(
                actions.general.setToast({
                    id: Date.now(),
                    message: 'Debe capturar el motivo de la cancelacion.',
                    type: 'warning',
                }),
            );
            return;
        }

        const response = await ingresoRequest.cancelarIngreso(
            selectedIngresoToCancel.ingresoId,
            cancelReason.trim(),
        );

        if (!response.success) {
            dispatch(
                actions.general.setToast({
                    id: Date.now(),
                    message: response.errors?.[0]?.message ?? 'No fue posible cancelar el ingreso.',
                    type: 'error',
                }),
            );
            return;
        }

        dispatch(
            actions.general.setToast({
                id: Date.now(),
                message: 'Ingreso cancelado correctamente.',
                type: 'success',
            }),
        );

        setShowCancelModal(false);
        setSelectedIngresoToCancel(null);
        setCancelReason('');
        debounced({ ...filters, currentPage, pageSize });
    };

    const handleConfirmCloseDonationEvent = async () => {
        if (!selectedIngresoToCloseDonationEvent) {
            return;
        }

        const response = await ingresoRequest.cerrarEventoDonacion(
            selectedIngresoToCloseDonationEvent.ingresoId,
        );

        if (!response.success) {
            dispatch(
                actions.general.setToast({
                    id: Date.now(),
                    message:
                        response.errors?.[0]?.message ??
                        'No fue posible cerrar el evento de donacion.',
                    type: 'error',
                }),
            );
            return;
        }

        dispatch(
            actions.general.setToast({
                id: Date.now(),
                message: 'Evento de donacion cerrado correctamente.',
                type: 'success',
            }),
        );

        setShowCloseDonationEventModal(false);
        setSelectedIngresoToCloseDonationEvent(null);
        debounced({ ...filters, currentPage, pageSize });
    };

    const handleSaveFenotiposAnticuerpos = async () => {
        if (!selectedIngresoFenotipo || !fenotipoAnticuerpo) {
            return;
        }

        setFenotipoLoading(true);
        const response = await ingresoRequest.updateFenotipoAnticuerpo(
            selectedIngresoFenotipo.ingresoId,
            fenotipoAnticuerpo,
        );

        if (!response.success) {
            dispatch(
                actions.general.setToast({
                    id: Date.now(),
                    message:
                        response.errors?.[0]?.message ??
                        'No fue posible guardar fenotipos y anticuerpos.',
                    type: 'error',
                }),
            );
            setFenotipoLoading(false);
            return;
        }

        setFenotipoAnticuerpo(response.data);
        setFenotipoLoading(false);
        dispatch(
            actions.general.setToast({
                id: Date.now(),
                message: 'Fenotipos y anticuerpos guardados correctamente.',
                type: 'success',
            }),
        );
        setShowFenotipoModal(false);
        setSelectedIngresoFenotipo(null);
    };

    const handleSaveBolsa = async () => {
        if (!selectedIngresoBolsa?.bolsaId || !bolsaData) {
            return;
        }

        setBolsaLoading(true);
        const response = await ingresoRequest.updateBolsaById(
            selectedIngresoBolsa.bolsaId,
            bolsaData,
        );

        if (!response.success) {
            dispatch(
                actions.general.setToast({
                    id: Date.now(),
                    message: response.errors?.[0]?.message ?? 'No fue posible guardar la bolsa.',
                    type: 'error',
                }),
            );
            setBolsaLoading(false);
            return;
        }

        setBolsaData(response.data);
        setBolsaLoading(false);
        setShowBolsaModal(false);
        setSelectedIngresoBolsa(null);
        dispatch(
            actions.general.setToast({
                id: Date.now(),
                message: 'Bolsa actualizada correctamente.',
                type: 'success',
            }),
        );
        debounced({ ...filters, currentPage, pageSize });
    };

    useEffect(() => {
        dispatch(actions.dashboard.ingreso.ingreso.setCurrentPage(1));
    }, [filters, dispatch]);

    useEffect(() => {
        debounced({ ...filters, currentPage: currentPage, pageSize });
    }, [currentPage, pageSize, debounced, filters]);

    useEffect(() => {
        void Promise.all([
            fetchTipoFenotipos(),
            fetchFenotipoTecnicas(),
            fetchEventosAdversos(),
            fetchTiposBolsa(),
        ]);
    }, []);

    const columns = useMemo(
        () =>
            IngresoColumns({
                onEdit: handleEditIngreso,
                onEditBolsa: handleOpenEditBolsa,
                onOpenAlmacenBolsa: (row) => {
                    const claveBolsa = row.bolsa?.trim();
                    if (!claveBolsa) return;
                    dispatch(
                        actions.dashboard.tabs.addTab({
                            label: 'Almacén de bolsas',
                            path: 'bancodesangre/almacendebolsas',
                            params: { claveBolsa },
                        }),
                    );
                },
                onGenerateBolsa: handleGenerateBolsa,
                onOpenHistoriaClinica: handleOpenHistoriaClinica,
                onOpenCuestionarioAutoexclusion: setSelectedIngresoCuestionario,
                onOpenOrdenesLaboratorio: handleOpenOrdenesLaboratorio,
                onOpenOrdenBolsas: handleOpenOrdenBolsas,
                onPrintHistoriaClinica: (row) =>
                    dispatch(actions.historiaClinica.imprimirReporte(row.ingresoId)),
                onViewReportHistoriaClinica: (row) =>
                    dispatch(actions.historiaClinica.visualizarReporte(row.ingresoId)),
                onEditFenotiposAnticuerpos: handleOpenFenotiposAnticuerpos,
                onReprintIngreso: handleOpenReprintIngreso,
                onReprintDonador: handleOpenReprintDonador,
                onCancel: handleOpenCancelIngreso,
                onCloseDonationEvent: handleOpenCloseDonationEvent,
                orderColumns,
            }),
        [orderColumns],
    );

    const {
        columnOrder,
        setColumnOrder,
        handleDrop,
        handleManagerDragOver,
        handleManagerDragStart,
    } = useColumnManager(columns);

    const skeletonColumnWidths = useMemo(() => {
        const visibleColumns =
            columnOrder.length > 0
                ? columnOrder
                      .map((index) => columns[index])
                      .filter((column) => column !== undefined && column.visible !== false)
                : columns.filter((column) => column.visible !== false);

        return visibleColumns.map((column) => column.width);
    }, [columns, columnOrder]);

    return (
        <div className="h-full flex flex-col">
            <IngresoFilters
                filters={filters}
                onChange={handleFilterChange}
                onNuevoIngreso={handleAgregarIngreso}
            />

            <div className="flex flex-wrap items-center gap-2 px-2 py-2 text-xs text-base-700">
                <Text className="text-base-700 text-xs font-medium" custom text="Estados: " />
                <EstatusIngreso reonly />
            </div>

            <div className="flex-1 overflow-auto">
                {loading ? (
                    <SkeletonTable
                        columnWidths={skeletonColumnWidths}
                        columns={6}
                        rows={Math.min(pageSize || 10, 10)}
                        defaultWidth="60px"
                    />
                ) : (
                    <Table
                        columns={columns}
                        customOrder={columnOrder}
                        data={results}
                        handleManagerDragStart={handleManagerDragStart}
                        handleDrop={handleDrop}
                        handleManagerDragOver={handleManagerDragOver}
                    />
                )}
            </div>

            {results && results.length > 0 && (
                <div className="flex flex-row min-h-7 items-center gap-2">
                    <Pagination
                        currentPage={currentPage}
                        totalPages={pages}
                        itemsPerPage={pageSize}
                        totalItems={count}
                        onPageChange={handlePageChange}
                        onItemsPerPageChange={handleItemsPerPageChange}
                        itemsPerPageOptions={pageSizeOptions}
                    />
                    <Svg
                        className="block translate-y-px text-base-700"
                        name="refresh"
                        tooltip="Refrescar"
                        onClick={() => {
                            dispatch(actions.dashboard.ingreso.ingreso.setCurrentPage(1));
                            debounced({ ...filters, currentPage: 1, pageSize });
                        }}
                    />
                    <ColumnManager
                        columns={columns}
                        columnOrder={columnOrder}
                        onReorder={setColumnOrder}
                        onSaveColumns={(updatedColumns) => {
                            const preferences = toColumnPreferences(updatedColumns);
                            if (preferences.length > 0) {
                                dispatch(
                                    actions.dashboard.ingreso.ingreso.setUpdateOrderColumns(
                                        preferences,
                                    ),
                                );
                            }
                        }}
                        onToggleColumn={(column, visible) => {
                            const id = column.vistaColumnaId;
                            if (typeof id === 'number' && Number.isInteger(id)) {
                                dispatch(
                                    actions.dashboard.ingreso.ingreso.updateOrderColumnsVisibility({
                                        id,
                                        visible,
                                    }),
                                );
                            }
                        }}
                    />
                </div>
            )}

            <Modal
                isOpen={showCancelModal}
                onClose={() => {
                    setShowCancelModal(false);
                    setSelectedIngresoToCancel(null);
                    setCancelReason('');
                }}
                sizeWidthModal={800}>
                <div className="flex flex-col gap-4">
                    <h3 className="text-2xl font-semibold text-base-700" style={{ marginTop: 25 }}>
                        Cancelar ingreso
                    </h3>
                    <p className="text-sm text-base-700">
                        Confirma la cancelacion del ingreso{' '}
                        {selectedIngresoToCancel?.clave ? ` ${selectedIngresoToCancel.clave}` : ''}{' '}
                        y captura el motivo.
                    </p>
                    <div>
                        <label className="mb-2 block text-sm font-semibold text-base-700">
                            Motivo de la cancelacion
                        </label>
                        <textarea
                            value={cancelReason}
                            onChange={(event) => setCancelReason(event.target.value)}
                            className="min-h-[140px] w-full rounded-sm border border-base-300 p-3 text-base-800"
                            placeholder="Escribe el motivo de la cancelacion"
                        />
                    </div>
                    <div className="flex justify-end gap-3">
                        <Button
                            text="Cerrar"
                            typeButton="outline"
                            onClick={() => {
                                setShowCancelModal(false);
                                setSelectedIngresoToCancel(null);
                                setCancelReason('');
                            }}
                        />
                        <Button text="Confirmar cancelacion" onClick={handleConfirmCancelIngreso} />
                    </div>
                </div>
            </Modal>

            <Modal
                isOpen={showCloseDonationEventModal}
                onClose={() => {
                    setShowCloseDonationEventModal(false);
                    setSelectedIngresoToCloseDonationEvent(null);
                }}
                sizeWidthModal={700}>
                <div className="flex flex-col gap-4">
                    <h3 className="text-2xl font-semibold text-base-700">
                        Cerrar evento de donacion
                    </h3>
                    <p className="text-sm text-base-700">
                        Confirma cerrar el evento de donacion
                        {selectedIngresoToCloseDonationEvent?.clave
                            ? ` ${selectedIngresoToCloseDonationEvent.clave}`
                            : ''}
                        . Una vez cerrado, el ingreso quedara como aceptado y solo podra cancelarse.
                    </p>
                    <div className="flex justify-end gap-3">
                        <Button
                            text="Cerrar"
                            typeButton="outline"
                            onClick={() => {
                                setShowCloseDonationEventModal(false);
                                setSelectedIngresoToCloseDonationEvent(null);
                            }}
                        />
                        <Button text="Confirmar cierre" onClick={handleConfirmCloseDonationEvent} />
                    </div>
                </div>
            </Modal>

            <FenotipoAnticuerpoModal
                isOpen={showFenotipoModal}
                loading={fenotipoLoading}
                data={fenotipoAnticuerpo}
                fenotipoOptions={fenotipoOptions.map((item) => ({
                    label: item.descripcion,
                    value: item.id,
                }))}
                tecnicaOptions={tecnicaOptions.map((item) => ({
                    label: item.descripcion,
                    value: item.id,
                }))}
                onClose={() => {
                    setShowFenotipoModal(false);
                    setSelectedIngresoFenotipo(null);
                    setFenotipoAnticuerpo(null);
                }}
                onChange={setFenotipoAnticuerpo}
                onSave={handleSaveFenotiposAnticuerpos}
            />

            <BolsaModal
                isOpen={showBolsaModal}
                loading={bolsaLoading}
                bolsa={bolsaData}
                anticoagulanteOptions={
                    anticoagulanteCombo?.data.map((item) => ({
                        label: item.descripcion,
                        value: item.id,
                    })) ?? []
                }
                eventoAdversoOptions={eventoAdversoOptions.map((item) => ({
                    label: item.descripcion,
                    value: item.id,
                }))}
                tipoBolsaOptions={tipoBolsaOptions.map((item) => ({
                    label: item.descripcion,
                    value: item.id,
                }))}
                onClose={() => {
                    setShowBolsaModal(false);
                    setSelectedIngresoBolsa(null);
                    setBolsaData(null);
                }}
                onChange={setBolsaData}
                onSave={handleSaveBolsa}
            />

            {showReprintLabelModal && (
                <ReprintLabelsModal
                    {...showReprintLabelModal}
                    reportsAvailables={reportsAvailables}
                />
            )}

            {selectedIngresoCuestionario && (
                <Suspense
                    fallback={
                        <Modal
                            isOpen
                            onClose={() => setSelectedIngresoCuestionario(null)}
                            sizeWidthModal={1500}
                            sizeHeightModal={600}>
                            <p role="status" className="p-4">
                                Cargando cuestionario...
                            </p>
                        </Modal>
                    }>
                    <CuestionarioAutoexclusionModal
                        ingresoId={selectedIngresoCuestionario.ingresoId}
                        ingresoClave={selectedIngresoCuestionario.clave}
                        isOpen
                        onClose={() => setSelectedIngresoCuestionario(null)}
                    />
                </Suspense>
            )}
        </div>
    );
};
