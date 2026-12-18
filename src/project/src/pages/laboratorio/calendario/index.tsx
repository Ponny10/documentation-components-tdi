import { useEffect, useMemo, useState } from 'react';

import 'moment/dist/locale/es';
import 'react-big-calendar/lib/css/react-big-calendar.css';
import { Calendar, momentLocalizer, type DateRange, type View } from 'react-big-calendar';
import { useDispatch, useSelector } from 'react-redux';
import moment from 'moment';

import { actions } from 'store/slices';
import { CustomToolbar } from 'pages/laboratorio/calendario/CustomToolbar';
import { DateMonth } from './DateMonth';
import { DiasNoLaborales } from './DiasNoLaborales';
import { Leyendas } from 'pages/laboratorio/calendario/Leyendas';
import { LimiteDonadores } from './LimiteDonadores';
import { ModalCalendario } from './ModalCalendario';
import Button from 'components/Button';
import { Input } from 'components/Input';
import Modal from 'components/Modal';
import type { _Dia } from 'models/laboratorio/calendario';
import type { RootState } from 'store/index';
import { requestApi } from 'utils/requestAPI';
import type { CalendarConfigDay } from 'models/citaAgenda';

moment.locale('es');
const localizer = momentLocalizer(moment);
moment.updateLocale('es', {
    week: {
        dow: 1,
    },
});

export const CalendarioPage = () => {
    const dispatch = useDispatch();
    const [date, setDate] = useState<Date>(new Date());
    const [eventos, setEventos] = useState<_Dia[]>([]);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [selectedDay, setSelectedDay] = useState<_Dia | null>(null);
    const [turno, setTurno] = useState<string>('');
    const [turnoId, setTurnoId] = useState<number>(0);
    const [viewCalendar, setViewCalendar] = useState<View>('month');
    const [configOpen, setConfigOpen] = useState(false);
    const [configSaving, setConfigSaving] = useState(false);
    const [calendarConfig, setCalendarConfig] = useState<CalendarConfigDay[]>([]);

    const {
        calendario: { infoCalendario, turnos },
        diasNoLaboral,
        leyendas,
        limiteDonadores,
        listTurno,
    } = useSelector((state: RootState) => state.laboratorio.calendario);
    const persistedCalendarConfig = useSelector(
        (state: RootState) => state.citaAgenda.configuration,
    );
    const configLoading = useSelector(
        (state: RootState) => state.citaAgenda.configurationLoading,
    );
    const configLoaded = useSelector(
        (state: RootState) => state.citaAgenda.configurationLoaded,
    );

    useEffect(() => {
        if (turnos.length === 0) return;
        if (turno === '') {
            setTurno(turnos[0].turno);
            return;
        }
        const donadoresTurno = turnos.find((t) => t.turno === turno)?.dias ?? [];
        setEventos(donadoresTurno);
    }, [turnos, turno]);

    // TODO:  Quitar ese useEffect, back tiene que mandar el id del turno
    useEffect(() => {
        const idTurno = listTurno.find((listTurno) => listTurno.descripcion === turno)?.id ?? 0;
        setTurnoId(idTurno);
    }, [listTurno, turno, turnos]);

    useEffect(() => {
        dispatch(
            actions.laboratorio.calendario.getCalendarioSearch({
                anio: infoCalendario.anio,
                mes: infoCalendario.mes,
            }),
        );
    }, [turno]);

    const eventosPorFecha = useMemo(() => {
        const map = new Map<string, (typeof eventos)[0]>();
        eventos.forEach((e) => {
            const key = new Date(e.fecha).toDateString();
            map.set(key, e);
        });
        return map;
    }, [eventos]);

    const showToast = (message: string, type: 'success' | 'error' | 'warning' = 'error') => {
        dispatch(actions.general.setToast({ id: Date.now(), message, type }));
    };

    const refreshCalendar = () => {
        dispatch(
            actions.laboratorio.calendario.getCalendarioSearch({
                anio: date.getFullYear(),
                mes: date.getMonth() + 1,
            }),
        );
    };

    useEffect(() => {
        if (configOpen) setCalendarConfig(persistedCalendarConfig);
    }, [configOpen, persistedCalendarConfig]);

    const saveCalendarConfig = async () => {
        if (
            calendarConfig.some(
                (day) => day.numeroCitasPorBloque <= 0 || day.minutosEntreCitas <= 0,
            )
        ) {
            showToast(
                'El numero de citas por bloque y los minutos entre citas deben ser mayores a 0.',
                'warning',
            );
            return;
        }
        if (
            calendarConfig.some(
                (day) => day.horaInicio && day.horaFinal && day.horaFinal < day.horaInicio,
            )
        ) {
            showToast('La hora final debe ser mayor o igual a la hora inicio.', 'warning');
            return;
        }

        setConfigSaving(true);
        const response = await requestApi<any>({
            method: 'PUT',
            target: 'api/Cita/ConfiguracionAgenda',
            data: { dias: calendarConfig },
            isLoading: false,
        });
        setConfigSaving(false);

        if (!response.success) {
            showToast(
                response.errors?.[0]?.message ??
                'No fue posible guardar la configuracion del calendario.',
            );
            return;
        }

        const payload = response.data as any;
        const savedConfig = payload?.dias ?? payload?.Dias ?? calendarConfig;
        setCalendarConfig(savedConfig);
        dispatch(actions.citaAgenda.setConfiguration(savedConfig));
        dispatch(
            actions.citaAgenda.loadMonthRequested({
                anio: date.getFullYear(),
                mes: date.getMonth() + 1,
                force: true,
                silent: true,
            }),
        );
        showToast('Configuración de calendario guardada correctamente.', 'success');
        setConfigOpen(false);
        refreshCalendar();
    };

    const handleSelecting = (start: Date) => {
        const dia = eventosPorFecha.get(start.toDateString());
        if (!dia) return false;
        setSelectedDay(dia);
        return true;
    };

    const onSelectSlot = ({ start }: DateRange) => setIsModalOpen(handleSelecting(start));

    const dayPropGetter = (date: Date): React.HTMLAttributes<HTMLDivElement> => {
        const hoy = new Date();
        hoy.setHours(0, 0, 0, 0);
        const fecha = new Date(date);
        fecha.setHours(0, 0, 0, 0);
        if (fecha < hoy) {
            return {
                style: {
                    backgroundColor: '#F1F1F1',
                },
            };
        }
        return {
            style: {},
        };
    };

    return (
        <div className="flex flex-1 flex-row h-full relative gap-2">
            <div className="flex flex-3 flex-col p-2">
                <div className="flex flex-row gap-2">
                    {turnos.map((turnoDisponible) => (
                        <Button
                            key={turnoDisponible.turno}
                            text={turnoDisponible.turno}
                            onClick={() => setTurno(turnoDisponible.turno)}
                            typeButton="custom"
                            className={[
                                'border border-base-300 text-base-500 min-w-24 cursor-pointer hover:bg-base-100 hover:text-base-700',
                                turno === turnoDisponible.turno && 'bg-base-100 text-base-700',
                            ].join(' ')}
                        />
                    ))}
                </div>
                <Calendar
                    culture="es"
                    components={{
                        month: {
                            dateHeader: ({ date }) => (
                                <DateMonth date={date} eventosPorFecha={eventosPorFecha} />
                            ),
                        },
                        toolbar: CustomToolbar,
                    }}
                    date={date}
                    endAccessor="end"
                    localizer={localizer}
                    onNavigate={(newDate: Date) => {
                        setDate(newDate);
                        dispatch(
                            actions.laboratorio.calendario.getCalendarioSearch({
                                anio: newDate.getFullYear(),
                                mes: newDate.getMonth() + 1,
                            }),
                        );
                    }}
                    onView={(e) => setViewCalendar(e)}
                    selectable
                    startAccessor="start"
                    view={viewCalendar}
                    onSelectSlot={onSelectSlot}
                    toolbar
                    onSelecting={({ start }) => handleSelecting(start)}
                    dayPropGetter={dayPropGetter}
                />
            </div>
            <div className="flex flex-col border-l border-base-300 p-2 min-w-44 max-w-120">
                <Button
                    text="Configuración"
                    typeButton="custom"
                    className="mb-2 border border-base-300 text-base-500 hover:bg-base-100 hover:text-base-700"
                    onClick={() => {
                        setCalendarConfig(persistedCalendarConfig);
                        setConfigOpen(true);
                        if (!configLoaded) {
                            dispatch(actions.citaAgenda.loadConfigurationRequested({}));
                        }
                    }}
                />
                {leyendas && <Leyendas leyendas={leyendas} />}
                {limiteDonadores && (
                    <LimiteDonadores
                        limiteDonandores={limiteDonadores}
                        turno={turno}
                        turnoId={turnoId}
                    />
                )}
                {diasNoLaboral && (
                    <DiasNoLaborales diasNoLaborales={diasNoLaboral} turno={turnoId} date={date} />
                )}
            </div>
            <Modal
                isOpen={configOpen}
                onClose={() => setConfigOpen(false)}
                sizeWidthModal={980}
                sizeHeightModal={700}>
                <h2 className="text-2xl font-semibold text-center text-base-700 mb-5">
                    Configuración de calendario
                </h2>
                {configLoading ? (
                    <div className="rounded border border-base-200 bg-base-50 p-8 text-center">
                        Cargando configuración del calendario...
                    </div>
                ) : (
                    <div className="max-h-[480px] overflow-auto rounded border border-base-200">
                        <table className="w-full table-auto text-sm">
                            <thead className="sticky top-0 bg-base-100">
                                <tr>
                                    <th className="p-3 text-left">Día</th>
                                    <th className="p-3 text-left">Citas por bloque</th>
                                    <th className="p-3 text-left">Minutos entre citas</th>
                                    <th className="p-3 text-left">Hora inicio</th>
                                    <th className="p-3 text-left">Hora final</th>
                                </tr>
                            </thead>
                            <tbody>
                                {calendarConfig.map((day, index) => (
                                    <tr key={day.diaSemanaFk} className="border-t border-base-200">
                                        <td className="p-3 font-semibold">{day.diaSemana}</td>
                                        <td className="p-3">
                                            <Input
                                                name={`bloque-${day.diaSemanaFk}`}
                                                type="number"
                                                min={1}
                                                value={day.numeroCitasPorBloque}
                                                onChange={(event) =>
                                                    setCalendarConfig((current) =>
                                                        current.map((item, itemIndex) =>
                                                            itemIndex === index
                                                                ? {
                                                                    ...item,
                                                                    numeroCitasPorBloque: Number(
                                                                        event.target.value,
                                                                    ),
                                                                }
                                                                : item,
                                                        ),
                                                    )
                                                }
                                            />
                                        </td>
                                        <td className="p-3">
                                            <Input
                                                name={`minutos-${day.diaSemanaFk}`}
                                                type="number"
                                                min={1}
                                                value={day.minutosEntreCitas}
                                                onChange={(event) =>
                                                    setCalendarConfig((current) =>
                                                        current.map((item, itemIndex) =>
                                                            itemIndex === index
                                                                ? {
                                                                    ...item,
                                                                    minutosEntreCitas: Number(
                                                                        event.target.value,
                                                                    ),
                                                                }
                                                                : item,
                                                        ),
                                                    )
                                                }
                                            />
                                        </td>
                                        <td className="p-3">
                                            <Input
                                                name={`inicio-${day.diaSemanaFk}`}
                                                type="time"
                                                value={day.horaInicio ?? ''}
                                                onChange={(event) =>
                                                    setCalendarConfig((current) =>
                                                        current.map((item, itemIndex) =>
                                                            itemIndex === index
                                                                ? {
                                                                    ...item,
                                                                    horaInicio:
                                                                        event.target.value,
                                                                }
                                                                : item,
                                                        ),
                                                    )
                                                }
                                            />
                                        </td>
                                        <td className="p-3">
                                            <Input
                                                name={`fin-${day.diaSemanaFk}`}
                                                type="time"
                                                value={day.horaFinal ?? ''}
                                                onChange={(event) =>
                                                    setCalendarConfig((current) =>
                                                        current.map((item, itemIndex) =>
                                                            itemIndex === index
                                                                ? {
                                                                    ...item,
                                                                    horaFinal: event.target.value,
                                                                }
                                                                : item,
                                                        ),
                                                    )
                                                }
                                            />
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
                <div className="flex justify-end gap-3 mt-6">
                    <Button
                        text="Cancelar"
                        disabled={configSaving}
                        onClick={() => setConfigOpen(false)}
                    />
                    <Button
                        text={configSaving ? 'Guardando...' : 'Guardar ajustes'}
                        typeButton="base"
                        disabled={configLoading || configSaving}
                        onClick={() => void saveCalendarConfig()}
                    />
                </div>
            </Modal>
            {isModalOpen && selectedDay && (
                <ModalCalendario
                    isModalOpen={isModalOpen}
                    selectedDay={selectedDay}
                    setIsModalOpen={setIsModalOpen}
                    turnoId={turnoId}
                />
            )}
        </div>
    );
};
