import { formatDateTime } from 'utils/formatDates';
import { lazy, Suspense, useCallback, useEffect, useMemo, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { z } from 'zod';

import Button from 'components/Button';
import { Input } from 'components/Input';
import Modal from 'components/Modal';
import { Pagination } from 'components/Pagination';
import { Select } from 'components/Select';
import { SelectConBusqueda } from 'components/Select/SelectConBusqueda';
import { Svg } from 'components/Svg';
import { actions } from 'store/slices';
import { privados, resolveEndpointVersion } from 'utils/apiEndpoints';
import { requestApi } from 'utils/requestAPI';
import { REGEX_PATTERNS } from 'src/utils/validations/regexPatterns';
import { nombrePersona, nombrePersonaRequerido } from 'utils/validations/nombrePersona';
import type { RootState } from 'store/index';
import { getCitaAgendaMonthKey, type CalendarDay } from 'models/citaAgenda';
import type { _CrearDonadorPrivadoV1Request } from 'models/administracion/catalogos/donador';
import type { _CrearPacientePrivadoV1Request } from 'models/administracion/catalogos/paciente';

const CitaQrModal = lazy(() => import('./CitaQrModal'));

const nombresAltaRapida = z.object({
    nombre: nombrePersonaRequerido(),
    apPaterno: nombrePersonaRequerido(),
    apMaterno: nombrePersona,
});

type PageInfo = {
    currentPage: number;
    pageSize: number;
    pages: number;
    total: number;
};

type Option = {
    label: string;
    value: string | number;
};

type CitaRow = {
    id: number;
    clave?: string | null;
    folioCita?: string | null;
    donadorFk?: number | null;
    pacienteFk?: number | null;
    donador?: string | null;
    paciente?: string | null;
    fechaCita?: string | null;
    fecha?: string | null;
    turno?: string | null;
    turnoFk?: number | null;
    tipoExtraccion?: string | null;
    tipoExtraccionFk?: number | null;
    estatus?: string | null;
    motivoCancelacion?: string | null;
    prioridad?: string | null;
};

type AvailableHour = {
    fechaHora: string;
    hora: string;
    disponible: boolean;
    mensaje?: string | null;
};

type CitaForm = {
    donador: number | '';
    paciente: number | '';
    fecha: string;
    turno: number | '';
    tipoExtraccion: number | '';
    prioridad: 'PROGRAMADA' | 'URGENTE';
};

type PersonForm = {
    nombre: string;
    apPaterno: string;
    apMaterno: string;
    fechaNacimiento: string;
    sexoFk: number | '';
    tipoDerechoHabienteFK: number | '';
    nss: string;
    agregadoMedico: string;
    colonia: string;
};

type AltaRapidaResponse = {
    pacienteId?: number;
    donadorId?: number;
    id?: number;
    clave?: string | null;
    nombre?: string | null;
    apPaterno?: string | null;
    apMaterno?: string | null;
};

const emptyInfo: PageInfo = { currentPage: 1, pageSize: 10, pages: 1, total: 0 };

const emptyCitaForm = (): CitaForm => ({
    donador: '',
    paciente: '',
    fecha: '',
    turno: '',
    tipoExtraccion: '',
    prioridad: 'PROGRAMADA',
});

const emptyPersonForm = (): PersonForm => ({
    nombre: '',
    apPaterno: '',
    apMaterno: '',
    fechaNacimiento: '',
    sexoFk: '',
    tipoDerechoHabienteFK: '',
    nss: '',
    agregadoMedico: '',
    colonia: '',
});

const todayInput = () => {
    const today = new Date();
    return `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}-${String(
        today.getDate(),
    ).padStart(2, '0')}`;
};

const toDateInput = (value?: string | null) => {
    if (!value) return '';
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) return '';
    return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(
        date.getDate(),
    ).padStart(2, '0')}`;
};

const toDateKey = (date: Date) =>
    `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(
        date.getDate(),
    ).padStart(2, '0')}`;

const toDateTimeInput = (value?: string | null) => {
    if (!value) return '';
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) return '';
    return `${toDateInput(value)}T${String(date.getHours()).padStart(2, '0')}:${String(
        date.getMinutes(),
    ).padStart(2, '0')}`;
};

const normalizeText = (value?: string | null) =>
    (value ?? '')
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .toUpperCase();

const normalizePersonValue = (value?: string | null) =>
    (value ?? '')
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .replace(/\u00D1|\u00F1/g, 'X')
        .toUpperCase()
        .replace(/[^A-Z\s]/g, ' ')
        .trim();

const getFirstLetter = (value?: string | null) => normalizePersonValue(value).charAt(0) || 'X';

const getFirstInternalVowel = (value?: string | null) =>
    normalizePersonValue(value).slice(1).match(/[AEIOU]/)?.[0] ?? 'X';

const getFirstInternalConsonant = (value?: string | null) =>
    normalizePersonValue(value).slice(1).match(/[BCDFGHJKLMNPQRSTVWXYZ]/)?.[0] ?? 'X';

const getCurpSexo = (sexo?: string | null) => {
    const normalized = normalizePersonValue(sexo);

    if (normalized.includes('FEMENINO') || normalized.includes('MUJER')) return 'M';
    if (normalized.includes('MASCULINO') || normalized.includes('HOMBRE')) return 'H';

    return 'X';
};

const generateCurp = ({
    nombre,
    apPaterno,
    apMaterno,
    fechaNacimiento,
    sexo,
}: {
    nombre: string;
    apPaterno: string;
    apMaterno: string;
    fechaNacimiento: string;
    sexo?: string | null;
}) => {
    if (!nombre.trim() && !apPaterno.trim() && !apMaterno.trim() && !fechaNacimiento) return '';

    const date = fechaNacimiento ? new Date(`${fechaNacimiento}T00:00:00`) : null;
    const fecha =
        date && !Number.isNaN(date.getTime())
            ? `${String(date.getFullYear()).slice(-2)}${String(date.getMonth() + 1).padStart(
                2,
                '0',
            )}${String(date.getDate()).padStart(2, '0')}`
            : 'XXXXXX';

    return `${getFirstLetter(apPaterno)}${getFirstInternalVowel(apPaterno)}${getFirstLetter(
        apMaterno,
    )}${getFirstLetter(nombre)}${fecha}${getCurpSexo(sexo)}XX${getFirstInternalConsonant(
        apPaterno,
    )}${getFirstInternalConsonant(apMaterno)}${getFirstInternalConsonant(nombre)}00`;
};

const getRowsAndInfo = (response: any, fallback: PageInfo) => {
    const payload = response.data as any;
    const data = payload?.data ?? payload?.Data ?? payload;
    const rows = data?.results ?? data?.Results ?? [];
    const rowCount = Array.isArray(rows) ? rows.length : 0;
    const info = data?.info ?? data?.Info ?? {};

    return {
        rows: Array.isArray(rows) ? (rows as CitaRow[]) : [],
        info: {
            currentPage: Number(info.currentPage ?? info.CurrentPage ?? fallback.currentPage),
            pageSize: Number(info.pageSize ?? info.PageSize ?? fallback.pageSize),
            pages: Number(info.pages ?? info.Pages ?? fallback.pages),
            total: Number(info.total ?? info.Total ?? rowCount ?? fallback.total),
        },
    };
};

const normalizeOptions = (items: any): Option[] => {
    const source = Array.isArray(items)
        ? items
        : Array.isArray(items?.data)
            ? items.data
            : Array.isArray(items?.data?.results)
                ? items.data.results
                : Array.isArray(items?.Data)
                    ? items.Data
                    : [];

    return source
        .map((item: Record<string, any>) => {
            const idKey = Object.keys(item).find((key) => key.toLowerCase().endsWith('id'));
            const value =
                item.id ?? item.Id ?? item.value ?? item.Value ?? (idKey ? item[idKey] : undefined);
            const label =
                item.descripcion ??
                item.Descripcion ??
                item.label ??
                item.Label ??
                [
                    item.clave ?? item.Clave,
                    item.nombre ?? item.Nombre,
                    item.apPaterno ?? item.ApPaterno,
                    item.apMaterno ?? item.ApMaterno,
                ]
                    .filter(Boolean)
                    .join(' - ');
            if (value === undefined || value === null) return null;
            return { label: String(label || value), value };
        })
        .filter(Boolean) as Option[];
};

const statusClass = (estatus?: string | null) => {
    const value = normalizeText(estatus);
    if (value.includes('CANCEL')) return 'text-red-600';
    if (value.includes('COMPLET') || value.includes('ASIST')) return 'text-green-600';
    return 'text-black';
};

const statusLabel = (estatus?: string | null) => {
    const value = normalizeText(estatus);
    if (value.includes('COMPLET')) return 'ASISTIDA';
    return estatus ?? 'EN_PROCESO';
};

export default function CitasPage() {
    const dispatch = useDispatch();
    const [rows, setRows] = useState<CitaRow[]>([]);
    const [info, setInfo] = useState<PageInfo>(emptyInfo);
    const [search, setSearch] = useState('');
    const [fechaInicio, setFechaInicio] = useState(todayInput());
    const [fechaFin, setFechaFin] = useState(todayInput());
    const [loading, setLoading] = useState(false);
    const [savingCita, setSavingCita] = useState(false);

    const [donadores, setDonadores] = useState<Option[]>([]);
    const [pacientes, setPacientes] = useState<Option[]>([]);
    const [turnos, setTurnos] = useState<Option[]>([]);
    const [tiposExtraccion, setTiposExtraccion] = useState<Option[]>([]);
    const [sexos, setSexos] = useState<Option[]>([]);
    const [tiposDerecho, setTiposDerecho] = useState<Option[]>([]);

    const [calendarOpen, setCalendarOpen] = useState(false);
    const [qrOpen, setQrOpen] = useState(false);
    const [calendarMonth, setCalendarMonth] = useState(() => new Date());
    const [formOpen, setFormOpen] = useState(false);
    const [mode, setMode] = useState<'create' | 'edit' | 'view'>('create');
    const [selected, setSelected] = useState<CitaRow | null>(null);
    const [form, setForm] = useState<CitaForm>(emptyCitaForm());
    const [hours, setHours] = useState<AvailableHour[]>([]);
    const [cancelOpen, setCancelOpen] = useState(false);
    const [cancelReason, setCancelReason] = useState('');
    const [personOpen, setPersonOpen] = useState(false);
    const [personType, setPersonType] = useState<'donador' | 'paciente'>('paciente');
    const [personForm, setPersonForm] = useState<PersonForm>(emptyPersonForm());
    const versionAltaPersona = resolveEndpointVersion(personType, 'create');
    const mostrarAfiliacion = versionAltaPersona === undefined;

    const calendarMonthKey = getCitaAgendaMonthKey(
        calendarMonth.getFullYear(),
        calendarMonth.getMonth() + 1,
    );
    const calendarDays = useSelector(
        (state: RootState) => state.citaAgenda.months[calendarMonthKey] ?? [],
    );
    const calendarLoading = useSelector(
        (state: RootState) => state.citaAgenda.loadingMonths[calendarMonthKey] ?? false,
    );

    const showToast = useCallback(
        (message: string, type: 'success' | 'error' | 'warning' = 'error') => {
            dispatch(actions.general.setToast({ id: Date.now(), message, type }));
        },
        [dispatch],
    );

    const loadRows = useCallback(
        async (page = info.currentPage, pageSize = info.pageSize) => {
            setLoading(true);
            const query = new URLSearchParams({
                page: String(Math.max(page, 1)),
                pageSize: String(pageSize),
                fechainicio: fechaInicio || todayInput(),
                fechafin: fechaFin || fechaInicio || todayInput(),
            });
            if (search.trim()) query.append('nombre', search.trim());

            const response = await requestApi<any>({
                method: 'GET',
                target: `api/Cita/Search?${query.toString()}`,
            });
            setLoading(false);

            if (!response.success) {
                showToast(response.errors?.[0]?.message ?? 'No fue posible consultar las citas.');
                return;
            }

            const normalized = getRowsAndInfo(response, { ...info, currentPage: page, pageSize });
            setRows(normalized.rows);
            setInfo(normalized.info);
        },
        [fechaFin, fechaInicio, info, search, showToast],
    );

    const loadCatalogs = useCallback(async () => {
        const [turnoRes, tipoRes, donadorRes, pacienteRes, sexoRes, derechoRes] = await Promise.all(
            [
                requestApi<any>({ method: 'GET', target: 'api/Turno/Combo', isLoading: false }),
                requestApi<any>({
                    method: 'GET',
                    target: 'api/TipoExtraccion/Combo',
                    isLoading: false,
                }),
                requestApi<any>({
                    method: 'GET',
                    target: 'api/Donador/Search?page=1&pageSize=200',
                    isLoading: false,
                }),
                requestApi<any>({
                    method: 'GET',
                    target: 'api/Paciente/Search?page=1&pageSize=200',
                    isLoading: false,
                }),
                requestApi<any>({ method: 'GET', target: 'api/Sexo/Combo', isLoading: false }),
                requestApi<any>({
                    method: 'GET',
                    target: 'api/TipoDerechoHabiente/Combo',
                    isLoading: false,
                }),
            ],
        );

        if (turnoRes.success) setTurnos(normalizeOptions(turnoRes.data));
        if (tipoRes.success) setTiposExtraccion(normalizeOptions(tipoRes.data));
        if (donadorRes.success) setDonadores(normalizeOptions(donadorRes.data));
        if (pacienteRes.success) setPacientes(normalizeOptions(pacienteRes.data));
        if (sexoRes.success) setSexos(normalizeOptions(sexoRes.data));
        if (derechoRes.success) setTiposDerecho(normalizeOptions(derechoRes.data));
    }, []);

    const refreshCalendar = useCallback(() => {
        dispatch(
            actions.citaAgenda.loadMonthRequested({
                anio: calendarMonth.getFullYear(),
                mes: calendarMonth.getMonth() + 1,
                force: true,
            }),
        );
    }, [calendarMonth, dispatch]);

    const loadHours = useCallback(
        async (fecha: string, turno?: number | '') => {
            const query = new URLSearchParams({ fecha });
            if (turno) query.append('turno', String(turno));
            const response = await requestApi<AvailableHour[]>({
                method: 'GET',
                target: `api/Cita/HorasDisponibles?${query.toString()}`,
            });
            if (!response.success) {
                showToast(response.errors?.[0]?.message ?? 'No fue posible consultar horarios.');
                setHours([]);
                return;
            }
            setHours(response.data ?? []);
        },
        [showToast],
    );

    useEffect(() => {
        void loadCatalogs();
    }, [loadCatalogs]);

    useEffect(() => {
        void loadRows(1, info.pageSize);
    }, [fechaFin, fechaInicio, search]);

    useEffect(() => {
        if (!calendarOpen || calendarDays.length > 0 || calendarLoading) return;

        dispatch(
            actions.citaAgenda.loadMonthRequested({
                anio: calendarMonth.getFullYear(),
                mes: calendarMonth.getMonth() + 1,
            }),
        );
    }, [calendarDays.length, calendarLoading, calendarMonth, calendarOpen, dispatch]);

    const calendarByDate = useMemo(() => {
        const map = new Map<string, CalendarDay>();
        calendarDays.forEach((day) => map.set(toDateInput(day.fecha), day));
        return map;
    }, [calendarDays]);

    const openCreateCalendar = () => {
        setSelected(null);
        setMode('create');
        setForm(emptyCitaForm());
        setHours([]);
        setCalendarOpen(true);
    };

    const openFormFromDay = async (day: CalendarDay) => {
        const date = toDateInput(day.fecha);
        if (!day.disponible) {
            showToast(day.mensaje ?? 'El día seleccionado no esta disponible.', 'warning');
            return;
        }
        const initial: CitaForm = {
            ...emptyCitaForm(),
            fecha: date,
            turno: turnos[0]?.value ? Number(turnos[0].value) : '',
        };
        setForm(initial);
        setCalendarOpen(false);
        setFormOpen(true);
        await loadHours(date, initial.turno);
    };

    const openEdit = async (row: CitaRow) => {
        const estatus = normalizeText(row.estatus);
        if (estatus.includes('CANCEL') || estatus.includes('COMPLET')) return;
        setSelected(row);
        setMode('edit');
        const nextForm: CitaForm = {
            donador: row.donadorFk ?? '',
            paciente: row.pacienteFk ?? '',
            fecha: toDateTimeInput(row.fechaCita ?? row.fecha),
            turno: row.turnoFk ?? '',
            tipoExtraccion: row.tipoExtraccionFk ?? '',
            prioridad: normalizeText(row.prioridad).includes('URGENTE') ? 'URGENTE' : 'PROGRAMADA',
        };
        setForm(nextForm);
        setFormOpen(true);
        await loadHours(toDateInput(row.fechaCita ?? row.fecha), nextForm.turno);
    };

    const openCancel = (row: CitaRow) => {
        setSelected(row);
        setCancelReason(row.motivoCancelacion ?? '');
        setCancelOpen(true);
    };

    const saveCita = async () => {
        if (!form.donador || !form.fecha || !form.tipoExtraccion) {
            showToast('Capture donador, fecha y tipo de extraccion.', 'warning');
            return;
        }
        const payload = {
            donador: Number(form.donador),
            paciente: form.paciente ? Number(form.paciente) : null,
            fecha: form.fecha,
            turno: form.turno ? Number(form.turno) : null,
            tipoExtraccion: Number(form.tipoExtraccion),
            prioridad: form.prioridad,
        };
        setSavingCita(true);
        const response = await requestApi<CitaRow>({
            method: mode === 'edit' && selected ? 'PUT' : 'POST',
            target: mode === 'edit' && selected ? `api/Cita/${selected.id}` : 'api/Cita',
            data: payload,
            isLoading: false,
        });
        setSavingCita(false);
        if (!response.success) {
            showToast(response.errors?.[0]?.message ?? 'No fue posible guardar la cita.');
            return;
        }
        showToast('Cita guardada correctamente.', 'success');
        setFormOpen(false);
        refreshCalendar();
        await loadRows();
    };

    const cancelCita = async () => {
        if (!selected) return;
        const isCanceled = normalizeText(selected.estatus).includes('CANCEL');
        if (isCanceled) {
            setCancelOpen(false);
            return;
        }
        if (!cancelReason.trim()) {
            showToast('Capture el motivo de cancelación.', 'warning');
            return;
        }
        const response = await requestApi<CitaRow>({
            method: 'POST',
            target: `api/Cita/${selected.id}/Cancel`,
            data: { motivo: cancelReason.trim() },
        });
        if (!response.success) {
            showToast(response.errors?.[0]?.message ?? 'No fue posible cancelar la cita.');
            return;
        }
        showToast('Cita cancelada correctamente.', 'success');
        setCancelOpen(false);
        refreshCalendar();
        await loadRows();
    };

    const asistirCita = async (row: CitaRow) => {
        const response = await requestApi<CitaRow>({
            method: 'POST',
            target: `api/Cita/${row.id}/Asistir`,
        });
        if (!response.success) {
            showToast(response.errors?.[0]?.message ?? 'No fue posible marcar asistencia.');
            return;
        }
        showToast('Asistencia registrada correctamente.', 'success');
        refreshCalendar();
        await loadRows();
    };

    const createPerson = async () => {
        if (
            !personForm.nombre.trim() ||
            !personForm.apPaterno.trim() ||
            !personForm.fechaNacimiento ||
            !personForm.sexoFk ||
            (mostrarAfiliacion && !personForm.tipoDerechoHabienteFK)
        ) {
            showToast(
                mostrarAfiliacion
                    ? 'Capture nombre, primer apellido, fecha de nacimiento, sexo y tipo de derechohabiente.'
                    : 'Capture nombre, primer apellido, fecha de nacimiento y sexo.',
                'warning',
            );
            return;
        }

        const nombres = nombresAltaRapida.safeParse(personForm);
        if (!nombres.success) {
            showToast(nombres.error.issues[0].message, 'warning');
            return;
        }

        if (
            mostrarAfiliacion &&
            personForm.nss.trim() &&
            !REGEX_PATTERNS.nss.regex.test(personForm.nss.trim())
        ) {
            showToast('El NSS debe tener 10 caracteres numericos.', 'warning');
            return;
        }

        if (
            mostrarAfiliacion &&
            personForm.agregadoMedico.trim() &&
            !REGEX_PATTERNS.agregadoMedico.regex.test(personForm.agregadoMedico.trim())
        ) {
            showToast(
                'El agregado medico debe tener formato: numero + M/F + anio + 2 letras.',
                'warning',
            );
            return;
        }

        const sexoLabel =
            sexos.find((option) => String(option.value) === String(personForm.sexoFk))?.label ?? '';
        const curp = generateCurp({
            ...nombres.data,
            fechaNacimiento: personForm.fechaNacimiento,
            sexo: sexoLabel,
        });

        const datosPersona = {
            clave: '',
            ...nombres.data,
            fechaNacimiento: personForm.fechaNacimiento,
            sexoFk: Number(personForm.sexoFk),
            curp,
            colonia: personForm.colonia.trim(),
            registradoCsi: false,
        } satisfies _CrearDonadorPrivadoV1Request;

        const response = await requestApi<AltaRapidaResponse>(
            versionAltaPersona
                ? {
                      ...privados[personType].create[versionAltaPersona],
                      data:
                          personType === 'paciente'
                              ? ({
                                    ...datosPersona,
                                    fechaDefuncion: null,
                                } satisfies _CrearPacientePrivadoV1Request)
                              : datosPersona,
                  }
                : {
                      method: 'POST',
                      target: personType === 'paciente' ? 'api/Paciente' : 'api/Donador',
                      data: {
                          ...datosPersona,
                          apMaterno: datosPersona.apMaterno || null,
                          curp: datosPersona.curp || null,
                          colonia: datosPersona.colonia || null,
                          tipoDerechoHabienteFK: Number(personForm.tipoDerechoHabienteFK),
                          tipoDerechoHabienteFk: Number(personForm.tipoDerechoHabienteFK),
                          nss: personForm.nss.trim() || null,
                          agregadoMedico: personForm.agregadoMedico.trim() || null,
                      },
                  },
        );

        if (!response.success) {
            showToast(response.errors?.[0]?.message ?? 'No fue posible guardar el registro.');
            return;
        }

        const created = response.data;
        const id = created?.pacienteId ?? created?.donadorId ?? created?.id;
        const label = [
            created?.clave,
            created?.nombre ?? personForm.nombre,
            created?.apPaterno ?? personForm.apPaterno,
            created?.apMaterno ?? personForm.apMaterno,
        ]
            .filter(Boolean)
            .join(' - ');

        if (id) {
            const option = { label: label || String(id), value: id };
            if (personType === 'paciente') {
                setPacientes((current) => [option, ...current.filter((item) => item.value !== id)]);
                setForm((current) => ({ ...current, paciente: id }));
            } else {
                setDonadores((current) => [option, ...current.filter((item) => item.value !== id)]);
                setForm((current) => ({ ...current, donador: id }));
            }
        } else {
            await loadCatalogs();
        }
        showToast('Registro agregado correctamente.', 'success');
        setPersonOpen(false);
    };

    const weekDays = ['Dom', 'Lun', 'Mar', 'Mie', 'Jue', 'Vie', 'Sab'];
    const firstDay = new Date(calendarMonth.getFullYear(), calendarMonth.getMonth(), 1).getDay();
    const monthDays = DateTimeDays(calendarMonth.getFullYear(), calendarMonth.getMonth() + 1);

    return (
        <div className="flex flex-col gap-3 h-full p-4 text-base-700">
            <div className="flex flex-wrap items-end gap-3">
                <Input
                    name="buscarCita"
                    label="Buscar"
                    placeholder="Buscar cita, donador o paciente"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                />
                <Input
                    name="fechaInicio"
                    label="Fecha inicio"
                    type="date"
                    value={fechaInicio}
                    onChange={(e) => setFechaInicio(e.target.value)}
                />
                <Input
                    name="fechaFin"
                    label="Fecha final"
                    type="date"
                    value={fechaFin}
                    onChange={(e) => setFechaFin(e.target.value)}
                />
                <div className="flex flex-wrap gap-2">
                    <Button
                        text="Agregar con QR"
                        typeButton="base"
                        onClick={() => setQrOpen(true)}
                    />
                    <Button text="Agregar cita" typeButton="base" onClick={openCreateCalendar} />
                </div>
            </div>

            <div className="flex flex-wrap items-center gap-4 text-sm">
                <span className="font-semibold">Leyendas:</span>
                <span className="flex items-center gap-2">
                    <span className="h-3 w-3 rounded-full bg-black" /> En proceso
                </span>
                <span className="flex items-center gap-2">
                    <span className="h-3 w-3 rounded-full bg-green-600" /> Asistida
                </span>
                <span className="flex items-center gap-2">
                    <span className="h-3 w-3 rounded-full bg-red-600" /> Cancelada
                </span>
                <span className="rounded-full bg-blue-100 px-3 py-1 text-blue-700 font-semibold">
                    PROGRAMADA
                </span>
                <span className="rounded-full bg-amber-100 px-3 py-1 text-amber-700 font-semibold">
                    URGENTE
                </span>
            </div>

            <div className="relative overflow-auto border border-base-200 rounded-sm shadow h-full">
                <table className="w-full table-auto text-sm">
                    <thead className="sticky top-0 bg-base-100 text-base-800">
                        <tr>
                            {[
                                'Id',
                                'Acciones',
                                'Folio',
                                'Donador',
                                'Paciente',
                                'Fecha cita',
                                'Turno',
                                'Tipo extracción',
                                'Prioridad',
                                'Estatus',
                                'Motivo cancelación',
                            ].map((header) => (
                                <th
                                    key={header}
                                    className="p-3 text-left border-r border-base-200 whitespace-nowrap">
                                    {header}
                                </th>
                            ))}
                        </tr>
                    </thead>
                    <tbody>
                        {loading ? (
                            <tr>
                                <td colSpan={11} className="p-8 text-center">
                                    Cargando...
                                </td>
                            </tr>
                        ) : rows.length === 0 ? (
                            <tr>
                                <td colSpan={11} className="p-8 text-center">
                                    No hay datos disponibles.
                                </td>
                            </tr>
                        ) : (
                            rows.map((row) => {
                                const estatus = normalizeText(row.estatus);
                                const editable =
                                    !estatus.includes('CANCEL') && !estatus.includes('COMPLET');
                                const canceled = estatus.includes('CANCEL');
                                return (
                                    <tr
                                        key={row.id}
                                        className={`${statusClass(row.estatus)} border-b border-base-200 hover:bg-base-50`}>
                                        <td className="p-3 border-r border-base-200">{row.id}</td>
                                        <td className="p-3 border-r border-base-200">
                                            <div className="flex items-center gap-3">
                                                {editable && (
                                                    <Svg
                                                        name="pencil"
                                                        tooltip="Editar"
                                                        className="cursor-pointer"
                                                        onClick={() => void openEdit(row)}
                                                    />
                                                )}
                                                {editable && (
                                                    <Svg
                                                        name="check2_all"
                                                        tooltip="Asistir"
                                                        className="cursor-pointer text-green-700"
                                                        onClick={() => void asistirCita(row)}
                                                    />
                                                )}
                                                <Svg
                                                    name={canceled ? 'eye' : 'x'}
                                                    tooltip={canceled ? 'Ver motivo' : 'Cancelar'}
                                                    className="cursor-pointer"
                                                    onClick={() => openCancel(row)}
                                                />
                                            </div>
                                        </td>
                                        <td className="p-3 border-r border-base-200">
                                            {row.clave ?? row.folioCita ?? 'Sin registro'}
                                        </td>
                                        <td className="p-3 border-r border-base-200">
                                            {row.donador ?? 'Sin registro'}
                                        </td>
                                        <td className="p-3 border-r border-base-200">
                                            {row.paciente ?? 'Sin registro'}
                                        </td>
                                        <td className="p-3 border-r border-base-200">
                                            {formatDateTime(row.fechaCita ?? row.fecha) || 'Sin registro'}
                                        </td>
                                        <td className="p-3 border-r border-base-200">
                                            {row.turno ?? 'Sin registro'}
                                        </td>
                                        <td className="p-3 border-r border-base-200">
                                            {row.tipoExtraccion ?? 'Sin registro'}
                                        </td>
                                        <td className="p-3 border-r border-base-200">
                                            <span
                                                className={`rounded-full px-2 py-1 text-xs font-semibold ${normalizeText(row.prioridad).includes('URGENTE') ? 'bg-amber-100 text-amber-700' : 'bg-blue-100 text-blue-700'}`}>
                                                {row.prioridad ?? 'PROGRAMADA'}
                                            </span>
                                        </td>
                                        <td className="p-3 border-r border-base-200">
                                            {statusLabel(row.estatus)}
                                        </td>
                                        <td className="p-3">
                                            {row.motivoCancelacion ?? 'Sin registro'}
                                        </td>
                                    </tr>
                                );
                            })
                        )}
                    </tbody>
                </table>
            </div>

            <div className="flex flex-wrap items-center gap-2">
                <Pagination
                    currentPage={info.currentPage || 1}
                    totalPages={Math.max(info.pages || 1, 1)}
                    itemsPerPage={info.pageSize || 10}
                    onPageChange={(page) => void loadRows(page, info.pageSize)}
                    onItemsPerPageChange={(pageSize) => void loadRows(1, pageSize)}
                    totalItems={0}
                />
                <Svg
                    className="text-base-700"
                    name="refresh"
                    tooltip="Refrescar"
                    onClick={() => void loadRows()}
                />
            </div>

            {qrOpen && (
                <Suspense
                    fallback={
                        <Modal
                            isOpen
                            onClose={() => setQrOpen(false)}
                            sizeWidthModal={960}
                            sizeHeightModal={650}>
                            <p role="status" className="p-4">Cargando lector QR...</p>
                        </Modal>
                    }>
                    <CitaQrModal
                        isOpen
                        onClose={() => setQrOpen(false)}
                        onNotify={showToast}
                    />
                </Suspense>
            )}

            <Modal
                isOpen={calendarOpen}
                onClose={() => setCalendarOpen(false)}
                sizeWidthModal={900}
                sizeHeightModal={720}
            >
                <h2 className="text-2xl font-semibold text-center text-base-700 mb-4">
                    Calendario de citas
                </h2>
                <div className="flex items-center justify-between mb-4">
                    <Button
                        text="Anterior"
                        onClick={() =>
                            setCalendarMonth(
                                (date) => new Date(date.getFullYear(), date.getMonth() - 1, 1),
                            )
                        }
                    />
                    <span className="text-lg font-semibold">
                        {calendarMonth.toLocaleDateString('es-MX', {
                            month: 'long',
                            year: 'numeric',
                        })}
                    </span>
                    <Button
                        text="Siguiente"
                        onClick={() =>
                            setCalendarMonth(
                                (date) => new Date(date.getFullYear(), date.getMonth() + 1, 1),
                            )
                        }
                    />
                </div>
                {calendarLoading && (
                    <div className="mb-3 rounded border border-base-200 bg-base-50 p-3 text-center text-base-700">
                        Cargando configuración del calendario...
                    </div>
                )}
                <div className="grid grid-cols-7 gap-2 text-center">
                    {weekDays.map((day) => (
                        <div key={day} className="font-semibold text-base-700">
                            {day}
                        </div>
                    ))}
                    {Array.from({ length: firstDay }).map((_, index) => (
                        <div key={`empty-${index}`} />
                    ))}
                    {Array.from({ length: monthDays }).map((_, index) => {
                        const date = new Date(
                            calendarMonth.getFullYear(),
                            calendarMonth.getMonth(),
                            index + 1,
                        );
                        const key = toDateKey(date);
                        const day = calendarByDate.get(key);
                        return (
                            <button
                                key={key}
                                type="button"
                                disabled={calendarLoading}
                                onClick={() => day && void openFormFromDay(day)}
                                className={`min-h-[86px] rounded border p-2 text-left transition hover:scale-[1.01] ${day?.disponible ? 'bg-white' : 'bg-base-50 opacity-80'}`}
                                style={{ borderColor: day?.color ?? '#e5e7eb' }}>
                                <div className="flex items-center justify-between">
                                    <span className="font-bold">{index + 1}</span>
                                    <span
                                        className="h-3 w-3 rounded-full"
                                        style={{ background: day?.color ?? '#9ca3af' }}
                                    />
                                </div>
                                <div className="text-xs mt-2">
                                    {day?.tipoDia ?? 'Sin configuración'}
                                </div>
                                <div className="text-xs mt-1">
                                    {day ? `${day.citasAgendadas}/${day.maximoCitas ?? 0}` : '0/0'}
                                </div>
                            </button>
                        );
                    })}
                </div>
            </Modal>

            <Modal
                isOpen={formOpen}
                onClose={() => setFormOpen(false)}
                sizeWidthModal={980}
                sizeHeightModal={760}
                isFullRender>
                <h2 className="text-2xl font-semibold text-center text-base-700 mb-5">
                    {mode === 'edit' ? 'Editar cita' : 'Agregar cita'}
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="flex gap-2 items-end">
                        <div className="flex-1">
                            <SelectConBusqueda
                                label="Donador"
                                options={donadores}
                                value={form.donador}
                                placeholder="Seleccione donador"
                                onChange={(value) =>
                                    setForm((current) => ({
                                        ...current,
                                        donador: value ? Number(value) : '',
                                    }))
                                }
                            />
                        </div>
                        <Button
                            text="Nuevo"
                            onClick={() => {
                                setPersonType('donador');
                                setPersonForm(emptyPersonForm());
                                setPersonOpen(true);
                            }}
                        />
                    </div>
                    <div className="flex gap-2 items-end">
                        <div className="flex-1">
                            <SelectConBusqueda
                                label="Paciente"
                                options={pacientes}
                                value={form.paciente}
                                placeholder="Seleccione paciente"
                                onChange={(value) =>
                                    setForm((current) => ({
                                        ...current,
                                        paciente: value ? Number(value) : '',
                                    }))
                                }
                            />
                        </div>
                        <Button
                            text="Nuevo"
                            onClick={() => {
                                setPersonType('paciente');
                                setPersonForm(emptyPersonForm());
                                setPersonOpen(true);
                            }}
                        />
                    </div>
                    <Select
                        label="Turno"
                        options={turnos}
                        value={form.turno}
                        defaultValue="Seleccione turno"
                        onChange={(value) => {
                            const turno = value ? Number(value) : '';
                            setForm((current) => ({ ...current, turno }));
                            if (form.fecha) void loadHours(form.fecha.slice(0, 10), turno);
                        }}
                    />
                    <Select
                        label="Tipo extraccion"
                        options={tiposExtraccion}
                        value={form.tipoExtraccion}
                        defaultValue="Seleccione tipo"
                        onChange={(value) =>
                            setForm((current) => ({ ...current, tipoExtraccion: Number(value) }))
                        }
                    />
                    <Select
                        label="Prioridad"
                        options={[
                            { label: 'Programada', value: 'PROGRAMADA' },
                            { label: 'Urgente', value: 'URGENTE' },
                        ]}
                        value={form.prioridad}
                        onChange={(value) =>
                            setForm((current) => ({
                                ...current,
                                prioridad: value === 'URGENTE' ? 'URGENTE' : 'PROGRAMADA',
                            }))
                        }
                    />
                    <Input
                        name="fechaSeleccionada"
                        label="Fecha seleccionada"
                        type="datetime-local"
                        value={form.fecha}
                        disabled
                        onChange={() => undefined}
                    />
                </div>
                <div className="mt-5">
                    <h3 className="text-lg font-semibold mb-2">Horas disponibles</h3>
                    <div className="flex flex-wrap gap-2">
                        {hours.length === 0 && <span>No hay horarios disponibles.</span>}
                        {hours.map((hour) => (
                            <Button
                                key={hour.fechaHora}
                                text={hour.hora}
                                disabled={!hour.disponible}
                                typeButton="custom"
                                className={`px-3 py-2 border ${form.fecha === toDateTimeInput(hour.fechaHora) ? 'bg-base-700 text-white' : 'bg-white text-base-700'} ${hour.disponible ? 'border-base-300' : 'border-red-200 text-red-300'}`}
                                onClick={() =>
                                    setForm((current) => ({
                                        ...current,
                                        fecha: toDateTimeInput(hour.fechaHora),
                                    }))
                                }
                            />
                        ))}
                    </div>
                </div>
                <div className="flex justify-end gap-3 mt-8">
                    <Button
                        text="Cancelar"
                        disabled={savingCita}
                        onClick={() => setFormOpen(false)}
                    />
                    <Button
                        text={savingCita ? 'Guardando...' : 'Guardar'}
                        disabled={savingCita}
                        typeButton="base"
                        onClick={() => void saveCita()}
                    />
                </div>
            </Modal>

            <Modal
                isOpen={cancelOpen}
                onClose={() => setCancelOpen(false)}
                sizeWidthModal={620}
                isFullRender>
                <h2 className="text-2xl font-semibold text-center text-base-700 mb-5">
                    {normalizeText(selected?.estatus).includes('CANCEL')
                        ? 'Motivo de cancelacion'
                        : 'Cancelar cita'}
                </h2>
                <textarea
                    className="min-h-[140px] w-full rounded border border-base-200 p-3 text-base-700"
                    value={cancelReason}
                    disabled={normalizeText(selected?.estatus).includes('CANCEL')}
                    onChange={(event) => setCancelReason(event.target.value)}
                    placeholder="Capture el motivo de cancelacion"
                />
                <div className="flex justify-end gap-3 mt-5">
                    <Button text="Cerrar" onClick={() => setCancelOpen(false)} />
                    {!normalizeText(selected?.estatus).includes('CANCEL') && (
                        <Button
                            text="Cancelar cita"
                            typeButton="base"
                            onClick={() => void cancelCita()}
                        />
                    )}
                </div>
            </Modal>

            <Modal
                isOpen={personOpen}
                onClose={() => setPersonOpen(false)}
                sizeWidthModal={760}
                isFullRender>
                <h2 className="text-2xl font-semibold text-center text-base-700 mb-5">
                    Agregar {personType === 'paciente' ? 'paciente' : 'donador'}
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <Input
                        name="nombre"
                        maskType="nombrePersona"
                        label="Nombre"
                        value={personForm.nombre}
                        onChange={(e) => setPersonForm((c) => ({ ...c, nombre: e.target.value }))}
                    />
                    <Input
                        name="apPaterno"
                        maskType="nombrePersona"
                        label="Primer apellido"
                        value={personForm.apPaterno}
                        onChange={(e) =>
                            setPersonForm((c) => ({ ...c, apPaterno: e.target.value }))
                        }
                    />
                    <Input
                        name="apMaterno"
                        maskType="nombrePersona"
                        label="Segundo apellido"
                        value={personForm.apMaterno}
                        onChange={(e) =>
                            setPersonForm((c) => ({ ...c, apMaterno: e.target.value }))
                        }
                    />
                    <Input
                        name="fechaNacimiento"
                        label="Fecha nacimiento"
                        type="date"
                        value={personForm.fechaNacimiento}
                        onChange={(e) =>
                            setPersonForm((c) => ({ ...c, fechaNacimiento: e.target.value }))
                        }
                    />
                    <Select
                        label="Sexo"
                        options={sexos}
                        value={personForm.sexoFk}
                        defaultValue="Seleccione sexo"
                        onChange={(value) =>
                            setPersonForm((c) => ({ ...c, sexoFk: Number(value) }))
                        }
                    />
                    {mostrarAfiliacion && (
                        <>
                            <Select
                                label="Tipo derechohabiente"
                                options={tiposDerecho}
                                value={personForm.tipoDerechoHabienteFK}
                                defaultValue="Seleccione tipo"
                                onChange={(value) =>
                                    setPersonForm((c) => ({
                                        ...c,
                                        tipoDerechoHabienteFK: Number(value),
                                    }))
                                }
                            />
                            <Input
                                label="NSS"
                                name="nss"
                                value={personForm.nss}
                                onChange={(e) =>
                                    setPersonForm((c) => ({ ...c, nss: e.target.value }))
                                }
                            />
                            <Input
                                label="Agregado medico"
                                name="agregadoMedico"
                                value={personForm.agregadoMedico}
                                onChange={(e) =>
                                    setPersonForm((c) => ({
                                        ...c,
                                        agregadoMedico: e.target.value.toUpperCase(),
                                    }))
                                }
                            />
                        </>
                    )}
                    <Input
                        label="Colonia"
                        name="colonia"
                        value={personForm.colonia}
                        onChange={(e) => setPersonForm((c) => ({ ...c, colonia: e.target.value }))}
                    />
                </div>
                <div className="flex justify-end gap-3 mt-8">
                    <Button text="Cancelar" onClick={() => setPersonOpen(false)} />
                    <Button text="Guardar" typeButton="base" onClick={() => void createPerson()} />
                </div>
            </Modal>
        </div>
    );
}

function DateTimeDays(year: number, month: number) {
    return new Date(year, month, 0).getDate();
}
