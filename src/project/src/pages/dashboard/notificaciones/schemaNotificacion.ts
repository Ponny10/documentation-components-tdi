import z from 'zod';

const idDestino = z
    .number('Identificador inválido')
    .min(0, { error: 'Identificador inválido' })
    .nullable();

export const CAMPOS_POR_TIPO: Record<string, string[]> = {
    CadaMinutos: ['intervaloMinutos'],
    DiaSemana: ['diaSemana', 'hora'],
    DiaMes: ['diaMes', 'hora'],
    PrimeraSemanaMes: ['mes', 'hora', 'diaSemana'],
};

const CAMPOS_CONDICIONALES = ['intervaloMinutos', 'diaSemana', 'diaMes', 'mes', 'hora'] as const;

export const schemaNotificacionPlantilla = z
    .object({
        clave: z.string().trim().nonempty({ error: 'Campo requerido' }),
        tipo: z.string().trim().nonempty({ error: 'Campo requerido' }),
        titulo: z.string().trim().nonempty({ error: 'Campo requerido' }),
        mensaje: z.string().trim().nullable(),
        usuarioDestinoFk: idDestino,
        perfilDestinoFk: idDestino,
        esProgramada: z.boolean().nullable(),
        frecuenciaTipo: z.string('Campo requerido').trim().nonempty({ error: 'Campo requerido' }),
        intervaloMinutos: z.number().nullable(),
        diaSemana: z.number().nullable(),
        diaMes: z.number().nullable(),
        mes: z.number().nullable(),
        hora: z.string().trim().nullable(),

        fechaInicioProgramada: z.string('Campo requerido').trim().nullable(),
        horaInicioProgramada: z.string().trim().nullable(),
        fechaFinProgramada: z.string('Campo requerido').trim().nullable(),
        horaFinProgramada: z.string().trim().nullable(),
        ultimaEjecucion: z.string().nullable(),
        proximaEjecucion: z.string().nullable(),
        activa: z.boolean(),
    })
    .superRefine((data, ctx) => {
        console.log(data);

        const {
            frecuenciaTipo,
            intervaloMinutos,
            diaSemana,
            diaMes,
            mes,
            hora,
            fechaInicioProgramada,
            horaInicioProgramada,
            fechaFinProgramada,
            horaFinProgramada,
        } = data;

        const esVacio = (valor: number | string | null | undefined) =>
            valor === 0 || valor === '' || valor === null || valor === undefined;

        const requerido = (
            valor: number | string | null | undefined,
            path: string,
            mensaje = 'Campo requerido para este tipo de frecuencia',
        ) => {
            if (esVacio(valor)) {
                ctx.addIssue({ code: 'custom', message: mensaje, path: [path] });
            }
        };

        const noAplica = (
            valor: number | string | null | undefined,
            path: string,
            mensaje = 'Este campo no aplica para este tipo de frecuencia',
        ) => {
            if (!esVacio(valor)) {
                ctx.addIssue({ code: 'custom', message: mensaje, path: [path] });
            }
        };

        switch (frecuenciaTipo) {
            case 'CadaMinutos':
                requerido(intervaloMinutos, 'intervaloMinutos');
                noAplica(diaSemana, 'diaSemana');
                noAplica(diaMes, 'diaMes');
                noAplica(mes, 'mes');
                noAplica(hora, 'hora');
                break;

            case 'DiaSemana':
                requerido(diaSemana, 'diaSemana');
                requerido(hora, 'hora');
                noAplica(intervaloMinutos, 'intervaloMinutos');
                noAplica(diaMes, 'diaMes');
                noAplica(mes, 'mes');
                break;

            case 'DiaMes':
                requerido(diaMes, 'diaMes');
                requerido(hora, 'hora');
                noAplica(intervaloMinutos, 'intervaloMinutos');
                noAplica(diaSemana, 'diaSemana');
                noAplica(mes, 'mes');
                break;

            case 'PrimeraSemanaMes':
                requerido(mes, 'mes');
                requerido(hora, 'hora');
                noAplica(intervaloMinutos, 'intervaloMinutos');
                noAplica(diaMes, 'diaMes');
                break;

            default:
                ctx.addIssue({
                    code: 'custom',
                    message: 'Tipo de frecuencia inválido',
                    path: ['frecuenciaTipo'],
                });
        }

        if (fechaInicioProgramada && fechaFinProgramada) {
            const inicio = new Date(
                `${fechaInicioProgramada}T${horaInicioProgramada || '00:00'}:00`,
            );
            const fin = new Date(`${fechaFinProgramada}T${horaFinProgramada || '00:00'}:00`);

            if (!isNaN(inicio.getTime()) && !isNaN(fin.getTime()) && fin < inicio) {
                ctx.addIssue({
                    code: 'custom',
                    message: 'La fecha final no puede ser anterior a la fecha de inicio',
                    path: ['fechaFinProgramada'],
                });
            }
        }
    })
    .transform((data) => {
        const vigentes = CAMPOS_POR_TIPO[data.frecuenciaTipo] ?? [];
        const limpio = { ...data };

        CAMPOS_CONDICIONALES.filter((campo) => !vigentes.includes(campo)).forEach((campo) => {
            limpio[campo] = null;
        });

        const { horaInicioProgramada, horaFinProgramada, ...resto } = limpio;

        return {
            ...resto,
            fechaInicioProgramada: resto.fechaInicioProgramada
                ? `${resto.fechaInicioProgramada}T${horaInicioProgramada || '00:00'}:00`
                : null,
            fechaFinProgramada: resto.fechaFinProgramada
                ? `${resto.fechaFinProgramada}T${horaFinProgramada || '00:00'}:00`
                : null,
        };
    });

export type _SchemaNotificacionPlantilla = z.infer<typeof schemaNotificacionPlantilla>;
export type _FormNotificacionPlantilla = z.input<typeof schemaNotificacionPlantilla>;
