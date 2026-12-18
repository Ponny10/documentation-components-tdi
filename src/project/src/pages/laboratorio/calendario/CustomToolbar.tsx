import { useEffect, useMemo, useState } from 'react';

import type { ToolbarProps } from 'react-big-calendar';

import { months } from 'src/utils/constants';
import { SelectConBusqueda } from 'components/Select/SelectConBusqueda';
import Button from 'components/Button';

export const CustomToolbar = ({ onNavigate, date }: ToolbarProps) => {
    const [mesSeleccionado, setMesSeleccionado] = useState<number | undefined>(date.getMonth() + 1);
    const [anioSeleccionado, setAnioSeleccionado] = useState<number | undefined>(
        date.getFullYear(),
    );

    const years = useMemo(() => {
        const currentYear = new Date().getFullYear();
        return Array.from({ length: 250 }, (_, i) => currentYear - 126 + i);
    }, []);

    const monthOptions = useMemo(() => months.map(({ label, value }) => ({ label, value })), []);

    const handleMonthChange = (value: string) => {
        console.log(value);

        if (value === '' || !value) {
            setMesSeleccionado(undefined);
            return;
        }

        const newDate = new Date(date);
        newDate.setMonth(Number(value) - 1);
        newDate.setFullYear(Number(anioSeleccionado));
        onNavigate('DATE', newDate);
        setMesSeleccionado(Number(value));
    };

    const handleYearChange = (year: string) => {
        if (year === '') {
            setAnioSeleccionado(undefined);
            return;
        }
        const newDate = new Date(date);
        newDate.setMonth(Number(mesSeleccionado) - 1);
        newDate.setFullYear(Number(year));
        onNavigate('DATE', newDate);
        setAnioSeleccionado(Number(year));
    };

    useEffect(() => {
        setMesSeleccionado(date.getMonth() + 1);
        setAnioSeleccionado(date.getFullYear());
    }, [date]);

    return (
        <>
            <div className="flex w-full items-center justify-between p-0.5">
                <Button
                    className="rotate-90 text-base-400 bg-white hover:bg-base-50 hover:text-base-700 hover:cursor-pointer"
                    onClick={() => onNavigate('PREV')}
                    svgName="chevron_down"
                    svgPosition="only"
                    tooltip="Mes anterior"
                    svgSize={20}
                    style={{ padding: 6 }}
                />
                <div className="flex justify-center flex-1 gap-0.5 z-[5]">
                    <SelectConBusqueda
                        onChange={(e) => handleMonthChange(String(e))}
                        options={monthOptions}
                        placeholder="Búsqueda por mes"
                        value={mesSeleccionado ?? undefined}
                    />
                    <SelectConBusqueda
                        onChange={(e) => handleYearChange(String(e))}
                        options={years.map((year) => ({ label: String(year), value: year }))}
                        placeholder="Búscqueda por año"
                        value={anioSeleccionado ?? undefined}
                    />
                </div>
                <Button
                    className="-rotate-90 text-base-400 bg-white hover:bg-base-50 hover:text-base-700 hover:cursor-pointer"
                    onClick={() => onNavigate('NEXT')}
                    svgName="chevron_down"
                    svgPosition="only"
                    tooltip="Mes siguiente"
                    svgSize={20}
                    style={{ padding: 6 }}
                />
            </div>
        </>
    );
};
