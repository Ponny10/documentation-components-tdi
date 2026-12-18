import { useEffect, useRef, useState, useMemo, useCallback } from 'react';

import 'moment/dist/locale/es';
import 'react-big-calendar/lib/css/react-big-calendar.css';
import { Calendar, DateLocalizer, type SlotInfo, type View } from 'react-big-calendar';
import { useDispatch } from 'react-redux';

import { actions } from 'store/slices';
import { CustomToolbar } from 'pages/laboratorio/calendario/CustomToolbar';
import { Input } from 'components/Input';
import { Text } from 'components/Text';
import type { _Dia } from 'models/laboratorio/calendario';

type CalendarFormFieldProps = {
    disabled: boolean;
    eventos: _Dia[];
    localizer: DateLocalizer;
    name: string;
    onChange?: (date: Date) => void;
    value?: Date | null;
    error?: string;
};

const dateKey = (value: Date | string) => {
    const rawValue = String(value);
    const datePart = rawValue.split('T')[0];

    if (/^\d{4}-\d{2}-\d{2}$/.test(datePart)) {
        const [year, month, day] = datePart.split('-').map(Number);
        return new Date(year, month - 1, day).toDateString();
    }

    return new Date(value).toDateString();
};

export const CalendarFormField = ({
    disabled = false,
    eventos,
    localizer,
    name,
    onChange,
    value,
    error,
}: CalendarFormFieldProps) => {
    const dispatch = useDispatch();

    const [date, setDate] = useState<Date | null>(value || null);
    const [isOpen, setIsOpen] = useState(false);
    const [view, setView] = useState<View>('month');

    const calendarRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (value) setDate(value);
    }, [value]);

    const eventosMap = useMemo(() => {
        const map = new Map<string, _Dia>();

        eventos.forEach((d) => {
            const key = dateKey(d.fecha);
            map.set(key, d);
        });

        return map;
    }, [eventos]);

    const isSelectableDate = useCallback(
        (date: Date) => {
            const dia = eventosMap.get(date.toDateString());
            if (!dia) return false;

            const today = new Date();
            today.setHours(0, 0, 0, 0);

            const fecha = new Date(dia.fecha);
            fecha.setHours(0, 0, 0, 0);

            if (fecha < today) return false;
            if (!dia.maximoDonadores) return false;
            if (dia.ordenesDelDia > dia.maximoDonadores) return false;

            return true;
        },
        [eventosMap],
    );

    const handleSelectSlot = useCallback(
        ({ start }: SlotInfo) => {
            if (!isSelectableDate(start)) return;

            setDate(start);
            onChange?.(start);
            setIsOpen(false);
        },
        [isSelectableDate, onChange],
    );

    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (
                isOpen &&
                calendarRef.current &&
                !calendarRef.current.contains(event.target as Node)
            ) {
                setIsOpen(false);
            }
        };

        document.addEventListener('mousedown', handleClickOutside);

        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, [isOpen]);

    const dayPropGetter = useCallback((date: Date) => {
        const today = new Date();
        today.setHours(0, 0, 0, 0);

        const current = new Date(date);
        current.setHours(0, 0, 0, 0);

        if (current < today) {
            return {
                style: {
                    backgroundColor: '#F1F1F1',
                },
            };
        }

        return {};
    }, []);

    const DateHeader = ({ date }: { date: Date }) => {
        const dia = eventosMap.get(date.toDateString());

        return (
            <div className="flex flex-col">
                <Text
                    className="text-start text-xs text-base-700 px-2 w-full h-2"
                    custom
                    styles={{
                        backgroundColor: dia ? dia.tipoDia.colorHex : '',
                    }}
                />

                <div className="flex flex-row justify-between px-2 md:flex-col md:px-0">
                    <Text
                        custom
                        className="text-sm font-medium text-base-700"
                        text={date.getDate().toString()}
                    />

                    {dia && dia.maximoDonadores! > 0 && (
                        <Text
                            custom
                            className="text-[10px] text-base-700"
                            text={`${dia.ordenesDelDia} / ${dia.maximoDonadores}`}
                        />
                    )}
                </div>

                {dia?.diaNoLaboral && (
                    <Text
                        custom
                        className="text-[10px] text-base-700"
                        text={dia.diaNoLaboral.descripcion}
                    />
                )}
            </div>
        );
    };

    const handleNavigate = (newDate: Date) => {
        setDate(newDate);

        dispatch(
            actions.laboratorio.calendario.getCalendarioSearch({
                anio: newDate.getFullYear(),
                mes: newDate.getMonth() + 1,
            }),
        );
    };

    return (
        <>
            <Input
                name={name}
                value={date ? date.toLocaleDateString('es-MX') : ''}
                readOnly
                placeholder="Selecciona una fecha"
                label="Fecha"
                disabled={disabled}
                error={error}
                onClick={() => !disabled && setIsOpen(true)}
            />

            {isOpen && (
                <div ref={calendarRef} className="absolute rounded z-10 w-auto">
                    <div className="bg-white border border-gray-300 rounded w-70">
                        <Calendar
                            culture="es"
                            localizer={localizer}
                            date={date || new Date()}
                            view={view}
                            selectable
                            toolbar
                            startAccessor="start"
                            endAccessor="end"
                            style={{ height: 500 }}
                            components={{
                                toolbar: CustomToolbar,
                                month: {
                                    dateHeader: DateHeader,
                                },
                            }}
                            onNavigate={handleNavigate}
                            onView={setView}
                            onSelectSlot={handleSelectSlot}
                            onSelecting={({ start }) => isSelectableDate(start)}
                            dayPropGetter={dayPropGetter}
                        />
                    </div>
                </div>
            )}
        </>
    );
};
