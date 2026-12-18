import { useEffect, useMemo, useState } from 'react';

import { useDispatch, useSelector } from 'react-redux';
import {
    addMonths,
    eachDayOfInterval,
    endOfMonth,
    endOfWeek,
    format,
    isSameDay,
    isSameMonth,
    startOfMonth,
    startOfWeek,
} from 'date-fns';
import { es } from 'date-fns/locale';

import { actions } from 'store/slices';
import { CardMetric } from './CardMetric';
import { getCitaAgendaMonthKey } from 'models/citaAgenda';
import Button from 'components/Button';
import { Svg } from 'components/Svg';
import { Text } from 'components/Text';
import type { _typeSvg } from 'models/components/svg';
import type { RootState } from 'store/index';
import { ProximosMantenimientos } from './ProximosMantenimientos';
import { ShorcutCard } from './ShortcutCard';

export default function DashboardHome() {
    const dispatch = useDispatch();
    const [today, setToday] = useState(() => new Date());
    const [month, setMonth] = useState(() => startOfMonth(new Date()));
    const [selectedTurnoId, setSelectedTurnoId] = useState<number | null>(null);
    const [todayByTurno, setTodayByTurno] = useState<
        Record<number, { ordenesDelDia: number; maximoDonadores: number | null }>
    >({});
    const user = useSelector((state: RootState) => state.auth.log.user);
    const { calendario } = useSelector((state: RootState) => state.laboratorio.calendario);
    const almacen = useSelector((state: RootState) => state.bancoDeSangre.almacenBolsas);
    const citaAgenda = useSelector((state: RootState) => state.citaAgenda);
    const inicioActivo = useSelector(
        (state: RootState) =>
            state.dashboard.tabs.activeTab === 'inicio' &&
            state.dashboard.tabs.activeChild === 'inicio/dashboard',
    );

    const monthKey = getCitaAgendaMonthKey(month.getFullYear(), month.getMonth() + 1);
    const todayMonthKey = getCitaAgendaMonthKey(today.getFullYear(), today.getMonth() + 1);
    const calendarLoaded =
        calendario.infoCalendario.anio === month.getFullYear() &&
        calendario.infoCalendario.mes === month.getMonth() + 1 &&
        calendario.turnos.length > 0;
    const turnos = calendarLoaded ? calendario.turnos : [];
    const selectedTurno =
        turnos.find((turno) => turno.turnoId === (selectedTurnoId ?? user.turnoFk)) ?? turnos[0];
    const citasByDay = useMemo(
        () =>
            new Map(
                (citaAgenda.months[monthKey] ?? []).map((day) => [day.fecha.slice(0, 10), day]),
            ),
        [citaAgenda.months, monthKey],
    );
    const ordenesByDay = useMemo(
        () =>
            new Map(
                (selectedTurno?.dias ?? []).map((day) => [
                    format(new Date(day.fecha), 'yyyy-MM-dd'),
                    day,
                ]),
            ),
        [selectedTurno],
    );
    const days = useMemo(
        () =>
            eachDayOfInterval({
                start: startOfWeek(startOfMonth(month), { weekStartsOn: 1 }),
                end: endOfWeek(endOfMonth(month), { weekStartsOn: 1 }),
            }),
        [month],
    );
    const todayKey = format(today, 'yyyy-MM-dd');
    const todayOrders = isSameMonth(month, today)
        ? ordenesByDay.get(todayKey)
        : todayByTurno[selectedTurnoId ?? selectedTurno?.turnoId ?? user.turnoFk];
    const todayCitas = (citaAgenda.months[todayMonthKey] ?? []).find(
        (day) => day.fecha.slice(0, 10) === todayKey,
    );
    const expiredCount =
        almacen.params?.IsCaducado === true && !almacen.loading && !almacen.error
            ? almacen.response.data.info.count
            : null;
    const expiredComponents =
        almacen.params?.IsCaducado === true ? (almacen.summary?.conteoComponentes ?? []) : [];

    useEffect(() => {
        if (!calendarLoaded || !isSameMonth(month, today)) return;
        setTodayByTurno(
            Object.fromEntries(
                turnos.flatMap((turno) => {
                    const day = turno.dias.find(
                        (item) => format(new Date(item.fecha), 'yyyy-MM-dd') === todayKey,
                    );
                    return day
                        ? [
                              [
                                  turno.turnoId,
                                  {
                                      ordenesDelDia: day.ordenesDelDia,
                                      maximoDonadores: day.maximoDonadores,
                                  },
                              ],
                          ]
                        : [];
                }),
            ),
        );
    }, [calendarLoaded, month, today, todayKey, turnos]);

    useEffect(() => {
        dispatch(
            actions.laboratorio.calendario.getCalendarioSearch({
                anio: month.getFullYear(),
                mes: month.getMonth() + 1,
            }),
        );
        dispatch(
            actions.citaAgenda.loadMonthRequested({
                anio: month.getFullYear(),
                mes: month.getMonth() + 1,
                silent: true,
            }),
        );
    }, [dispatch, month]);

    useEffect(() => {
        dispatch(
            actions.bancoDeSangre.almacenBolsas.search({
                almacen: true,
                page: 1,
                pageSize: 1,
                IsCaducado: true,
            }),
        );
    }, [dispatch]);

    useEffect(() => {
        if (inicioActivo) {
            dispatch(actions.administracion.catalogos.equipoActions.consultarProximosMantenimientos());
        }
    }, [dispatch, inicioActivo]);

    const refresh = () => {
        const now = new Date();
        setToday(now);
        setMonth(startOfMonth(now));
        dispatch(actions.administracion.catalogos.equipoActions.consultarProximosMantenimientos());
        dispatch(
            actions.laboratorio.calendario.getCalendarioSearch({
                anio: now.getFullYear(),
                mes: now.getMonth() + 1,
            }),
        );
        dispatch(
            actions.citaAgenda.loadMonthRequested({
                anio: now.getFullYear(),
                mes: now.getMonth() + 1,
                force: true,
                silent: true,
            }),
        );
        dispatch(
            actions.bancoDeSangre.almacenBolsas.search({
                almacen: true,
                page: 1,
                pageSize: 1,
                IsCaducado: true,
            }),
        );
    };
    const openTab = (label: string, path: string) =>
        dispatch(actions.dashboard.tabs.addTab({ label, path }));

    return (
        <main className="h-full min-h-0 w-full overflow-y-auto">
            <div className="mx-auto space-y-6">
                <header className="flex flex-wrap items-center justify-between  rounded-xl bg-base-50 p-8 text-base-700">
                    <div className="flex flex-1 flex-col gap-4">
                        <Text className="text-sm text-base-700" custom text="Resumen operativo" />
                        <Text
                            className="text-5xl text-base-700 font-medium"
                            custom
                            text={`Buen día, ${user.usuario.nombre[0].toLocaleUpperCase() + user.usuario.nombre.slice(1).toLocaleLowerCase() || 'equipo'}`}
                        />
                        <Text className="text-sm text-base-700" custom text="Resumen operativo">
                            {format(today, "EEEE d 'de' MMMM 'de' yyyy", { locale: es })}
                            {selectedTurno ? ` · Turno ${selectedTurno.turno}` : ''}
                        </Text>
                    </div>
                    <Button
                        text="Actualizar"
                        svgName="refresh"
                        typeButton="custom"
                        onClick={refresh}
                        className="border border-base-200 text-base-700 bg-white hover:bg-base-200"
                    />
                </header>

                <section aria-label="Indicadores de hoy" className="grid gap-4 grid-cols-4">
                    <CardMetric
                        title="Órdenes de hoy"
                        value={todayOrders?.ordenesDelDia ?? null}
                        detail={
                            selectedTurno ? `Turno ${selectedTurno.turno}` : 'Sin datos del turno'
                        }
                        icon="clipboard_list"
                        tone="bg-sky-50 text-sky-700"
                        onClick={() => openTab('Calendario', 'bancodesangre/calendario')}
                    />
                    {/* <CardMetric
                        title="Citas agendadas hoy"
                        value={
                            citaAgenda.months[todayMonthKey]
                                ? (todayCitas?.citasAgendadas ?? 0)
                                : null
                        }
                        detail="Agenda de citas"
                        icon="calendar_check_2"
                        tone="bg-violet-50 text-violet-700"
                        onClick={() => openTab('Citas', 'bancodesangre/citas')}
                    /> */}
                    <CardMetric
                        title="Cupo disponible hoy"
                        value={
                            todayOrders?.maximoDonadores == null
                                ? null
                                : Math.max(
                                      todayOrders.maximoDonadores - todayOrders.ordenesDelDia,
                                      0,
                                  )
                        }
                        detail={
                            todayOrders?.maximoDonadores == null
                                ? 'Sin límite configurado'
                                : 'Espacios para donadores'
                        }
                        icon="user_round_group"
                        tone="bg-emerald-50 text-emerald-700"
                    />
                    <CardMetric
                        title="Bolsas caducadas"
                        value={expiredCount}
                        detail={almacen.error ?? 'En almacén'}
                        icon="warning"
                        tone="bg-rose-50 text-rose-700"
                        onClick={() =>
                            openTab('Almacén de bolsas', 'bancodesangre/almacendebolsas')
                        }
                    />
                </section>

                <section className="rounded-2xl border border-base-200 p-5 text-base-700">
                    <Text className="text-sm font-medium" custom text="Accesos rápidos" />
                    <Text className="text-sm" custom text="Opciones recomendadas" />
                    <div className="grid gap-4 grid-cols-4 mt-4">
                        <ShorcutCard
                            title="Ingresos"
                            icon="clipboard_plus"
                            tone="bg-green-50 text-green-700"
                            onClick={() => openTab('Ingresos', 'inicio/ingresos')}
                        />
                        <ShorcutCard
                            title="Almacén de bolsas"
                            icon="archive"
                            tone="bg-gray-100 text-gray-700"
                            onClick={() =>
                                openTab('Almacén de bolsas', 'bancodesangre/almacendebolsas')
                            }
                        />
                        <ShorcutCard
                            title="Ver calendario"
                            icon="calendar"
                            tone="bg-blue-50 text-blue-700"
                            onClick={() => openTab('Calendario', 'bancodesangre/calendario')}
                        />
                        <ShorcutCard
                            title="Fragmentación pediatrica"
                            icon="component"
                            tone="bg-rose-100 text-rose-700"
                            onClick={() =>
                                openTab(
                                    'Fragmentación pediatrica',
                                    'bancodesangre/fragmentacion/fragmentacionesPediatricas',
                                )
                            }
                        />
                    </div>
                </section>

                <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_300px]">
                    <section
                        className="min-w-0 rounded-2xl border border-base-200 bg-white p-4 shadow-md"
                        aria-labelledby="dashboard-calendar-title">
                        <div className="mb-5 flex flex-wrap items-start justify-between gap-3">
                            <div>
                                <Text
                                    className="text-base-700 text-sm font-medium"
                                    custom
                                    text="Calendario de donación"
                                />
                                <Text
                                    className="text-base-700 text-xs"
                                    custom
                                    text="Órdenes y citas programadas por día"
                                />
                            </div>
                            <div className="flex items-center gap-2">
                                <Button
                                    text="Anterior"
                                    onClick={() => setMonth((value) => addMonths(value, -1))}
                                />
                                <Text
                                    className="min-w-28 text-center text-sm font-medium capitalize"
                                    custom
                                    text={format(month, 'MMMM yyyy', { locale: es })}
                                />
                                <Button
                                    text="Siguiente"
                                    onClick={() => setMonth((value) => addMonths(value, 1))}
                                />
                            </div>
                        </div>
                        {turnos.length > 1 && (
                            <div
                                className="mb-5 flex flex-wrap gap-2"
                                aria-label="Seleccionar turno">
                                {turnos.map((turno) => (
                                    <div
                                        className={`flex flex-row justify-between items-center text-sm gap-1 rounded-full px-3 py-1 text-base-700 border border-base-200
                                            ${turno.turnoId === selectedTurnoId ? 'bg-base-100' : ''} hover:bg-base-200 cursor-pointer`}
                                        onClick={() => setSelectedTurnoId(turno.turnoId)}>
                                        <Svg key={turno.turnoId} name="calendar_clock" size={16} />
                                        {turno.turno}
                                    </div>
                                ))}
                            </div>
                        )}
                        <div className="grid grid-cols-7 gap-2 text-center text-xs text-base-700 font-medium ">
                            {['Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb', 'Dom'].map((day) => (
                                <Text className="bg-base-100 p-2 rounded-sm" custom text={day} />
                            ))}
                            {days.map((day) => {
                                const key = format(day, 'yyyy-MM-dd');
                                const orders = ordenesByDay.get(key);
                                const citas = citasByDay.get(key);
                                const inMonth = isSameMonth(day, month);
                                return (
                                    <div
                                        key={key}
                                        title={
                                            inMonth
                                                ? `${orders?.ordenesDelDia ?? 0} órdenes · ${citas?.citasAgendadas ?? 0} citas`
                                                : undefined
                                        }
                                        className={`min-h-30 rounded-sm border p-0 text-left ${inMonth ? 'border-base-100 bg-base-50' : 'border-transparent bg-white text-base-300'} ${isSameDay(day, today) ? 'ring-2 ring-base-700' : ''}`}>
                                        <Text
                                            className={`inline-flex ml-0.5 mt-0.5 size-8 items-center justify-center rounded-full ${isSameDay(day, today) ? 'bg-base-700 text-white' : ''}`}
                                            custom
                                            text={format(day, 'd')}
                                        />
                                        {inMonth && (
                                            <div className="mt-0.5">
                                                {orders && (
                                                    <Text
                                                        custom
                                                        className="rounded bg-base-200 p-2 text-base-700"
                                                        text={
                                                            orders.maximoDonadores === null
                                                                ? `${orders.ordenesDelDia} órdenes`
                                                                : `${orders.ordenesDelDia} órdenes de ${orders.maximoDonadores}`
                                                        }
                                                    />
                                                )}
                                                {citas && citas.citasAgendadas > 0 && (
                                                    <Text
                                                        className="rounded bg-base-200 p-2 text-base-700"
                                                        custom
                                                        text={`${citas.citasAgendadas} citas`}
                                                    />
                                                )}
                                            </div>
                                        )}
                                    </div>
                                );
                            })}
                        </div>
                        {!calendarLoaded && !citaAgenda.loadingMonths[monthKey] && (
                            <p className="mt-4 text-sm text-base-700">
                                Órdenes del mes no disponibles.
                            </p>
                        )}
                    </section>

                    <aside className="flex gap-2 flex-col">
                        <ProximosMantenimientos />
                        <section
                            className="rounded-2xl border border-base-200 bg-white p-5 shadow-sm"
                            aria-labelledby="expired-components-title">
                            <div className="flex items-center gap-2">
                                <span className="flex justify-center items-center rounded-full size-8 text-red-700 bg-rose-100">
                                    <Svg name="component" size={16} clickable={false} />
                                </span>
                                <Text
                                    className="text-base-700 text-sm font-medium"
                                    custom
                                    text={'Caducadas por componente'}
                                />
                            </div>
                            {almacen.error ? (
                                <Text
                                    className="text-rose-600 text-sm"
                                    custom
                                    text={almacen.error}
                                />
                            ) : expiredComponents.length === 0 ? (
                                <Text
                                    className="text-base-600 text-sm"
                                    custom
                                    text={
                                        almacen.loading
                                            ? 'Cargando…'
                                            : 'Sin bolsas caducadas registradas.'
                                    }
                                />
                            ) : (
                                <ul className="mt-4">
                                    {expiredComponents.map((item) => (
                                        <li
                                            key={item.componenteFk}
                                            className="flex items-center justify-between gap-2 border-b border-base-200 text-sm p-0.5 hover:bg-base-300">
                                            <Text
                                                className="text-base-700 text-sm"
                                                custom
                                                text={item.componenteClave || item.componente}
                                            />
                                            <Text
                                                className="text-base-700 text-sm font-medium"
                                                custom
                                                text={String(item.cantidad)}
                                            />
                                        </li>
                                    ))}
                                </ul>
                            )}
                        </section>
                    </aside>
                </div>
            </div>
        </main>
    );
}
