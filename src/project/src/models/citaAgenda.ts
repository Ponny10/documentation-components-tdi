export type CalendarDay = {
    fecha: string;
    disponible: boolean;
    tipoDia: string;
    color: string;
    citasAgendadas: number;
    maximoCitas?: number | null;
    mensaje?: string | null;
};

export type CalendarConfigDay = {
    diaSemanaFk: number;
    diaSemana: string;
    numeroCitasPorBloque: number;
    minutosEntreCitas: number;
    horaInicio?: string | null;
    horaFinal?: string | null;
};

export const getCitaAgendaMonthKey = (anio: number, mes: number) =>
    `${anio}-${String(mes).padStart(2, '0')}`;

