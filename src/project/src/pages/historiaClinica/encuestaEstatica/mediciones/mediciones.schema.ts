import { z } from 'zod';
import { FECHA_DEPENDE_DE, MEDIDA_FK, RANGO_PRESION, RANGOS_MEDIDA } from './mediciones.constants';

export type _RespuestaValue = string | boolean | number | null;

export type _MedicionesFormValues = {
    respuestas: Record<string, _RespuestaValue>;
};

export type _MedidaFkToRespuestaId = Record<number, string>;
const parseNumero = (value: _RespuestaValue): number => {
    if (typeof value === 'number') return value;
    return Number(String(value).trim().replace(',', '.'));
};

export const createMedicionesSchema = (medidaFkMap: _MedidaFkToRespuestaId) => {
    // respuestaId -> medidaFk (inverso del mapa recibido)
    const respuestaIdToFk = Object.fromEntries(
        Object.entries(medidaFkMap).map(([fk, respuestaId]) => [respuestaId, Number(fk)]),
    ) as Record<string, number>;

    return z
        .object({
            respuestas: z.record(
                z.string(),
                z.union([z.string(), z.boolean(), z.number(), z.null()]),
            ),
        })
        .superRefine((data, ctx) => {
            const idGestas = medidaFkMap[MEDIDA_FK.GESTAS];
            const idsDesglose = [
                medidaFkMap[MEDIDA_FK.CESAREAS],
                medidaFkMap[MEDIDA_FK.PARTOS],
                medidaFkMap[MEDIDA_FK.ABORTOS],
            ];
            const gestas = Number(data.respuestas[idGestas]) || 0;
            const suma = idsDesglose.reduce(
                (total, id) => total + (Number(data.respuestas[id]) || 0),
                0,
            );

            Object.entries(data.respuestas).forEach(([respuestaId, value]) => {
                const path = ['respuestas', respuestaId];
                const fk = respuestaIdToFk[respuestaId];

                const conteoFk = FECHA_DEPENDE_DE[fk];
                if (conteoFk !== undefined) {
                    const idConteo = medidaFkMap[conteoFk];
                    const conteo = Number(data.respuestas[idConteo]) || 0;
                    if (conteo <= 0) return;
                }

                const isEmpty = value === null || value === undefined || value === '';

                if (isEmpty) {
                    if (gestas > 1 && suma === gestas && idsDesglose.includes(respuestaId)) return;
                    ctx.addIssue({ code: 'custom', message: 'Este campo es requerido', path });
                    return;
                }

                if (fk === MEDIDA_FK.PRESION_ARTERIAL) {
                    const [sisRaw = '', diaRaw = ''] = String(value)
                        .split('/')
                        .map((parte) => parte.trim());

                    if (!sisRaw || !diaRaw) {
                        ctx.addIssue({
                            code: 'custom',
                            message: 'Capture la presión sistólica y la diastólica',
                            path,
                        });
                        return;
                    }

                    const sis = Number(sisRaw);
                    const dia = Number(diaRaw);

                    if (!Number.isInteger(sis) || !Number.isInteger(dia)) {
                        ctx.addIssue({
                            code: 'custom',
                            message: 'La presión debe estar formada por números enteros',
                            path,
                        });
                        return;
                    }

                    const { sistolica, diastolica } = RANGO_PRESION;

                    if (sis < sistolica.min || sis > sistolica.max) {
                        ctx.addIssue({
                            code: 'custom',
                            message: `La sistólica debe estar entre ${sistolica.min} y ${sistolica.max} mmHg`,
                            path,
                        });
                    } else if (dia < diastolica.min || dia > diastolica.max) {
                        ctx.addIssue({
                            code: 'custom',
                            message: `La diastólica debe estar entre ${diastolica.min} y ${diastolica.max} mmHg`,
                            path,
                        });
                    } else if (sis <= dia) {
                        ctx.addIssue({
                            code: 'custom',
                            message: 'La sistólica debe ser mayor que la diastólica',
                            path,
                        });
                    }
                    return;
                }

                // Medidas numéricas con rango
                const rango = RANGOS_MEDIDA[fk];
                if (!rango) return;

                const num = parseNumero(value);
                if (!Number.isFinite(num)) {
                    ctx.addIssue({ code: 'custom', message: 'Debe ser un número válido', path });
                    return;
                }
                if (rango.entero && !Number.isInteger(num)) {
                    ctx.addIssue({ code: 'custom', message: 'Debe ser un número entero', path });
                    return;
                }
                if (num < rango.min || num > rango.max) {
                    const unidad = rango.unidad ? ` ${rango.unidad}` : '';
                    ctx.addIssue({
                        code: 'custom',
                        message: `${rango.etiqueta} debe estar entre ${rango.min} y ${rango.max}${unidad}`,
                        path,
                    });
                }
            });

            // --- validación obstétrica existente ---
            if (!idGestas || idsDesglose.some((id) => !id)) return;

            if (suma !== gestas && suma + 1 !== gestas) {
                ctx.addIssue({
                    code: 'custom',
                    message:
                        'La suma de cesáreas, partos y abortos debe ser igual al número de gestas o 1 menos que el número de gestas',
                    path: ['respuestas', idGestas],
                });
            }
        });
};
