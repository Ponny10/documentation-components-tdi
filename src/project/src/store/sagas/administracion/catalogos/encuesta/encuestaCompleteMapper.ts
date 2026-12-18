import type {
    _EncuestaCompleteMapped,
    _EncuestaCompleteResponse,
} from 'models/administracion/catalogos/encuesta';
import type {
    _EncuestaCompleteBodyRequest,
    _Seccion,
} from 'models/administracion/catalogos/encuestaSeccion';

export const encuestaCompleteMapper = {
    fromApiComplete: (data: _EncuestaCompleteResponse): _EncuestaCompleteMapped => ({
        selectedEncuesta: {
            encuestaId: data.encuestaId,
            name: data.nombreEncuesta,
            descripcion: data.descripcion,
            encuestaVersionActual: data.encuestaVersionActual,
        },
        seccionesAgregadas: data.secciones.map(
            (s): _Seccion => ({
                id: s.encuestaSeccionId,
                seccionName: s.descripcion,
                sexoFk: s.sexoFk === 2 ? 1 : 0,
                encuestaSeccionCatalogoFk: s.encuestaSeccionCatalogoFk,
                questions: s.preguntas.map((q) => ({
                    id: q.encuestaPreguntaId,
                    type: {
                        id: q.tipoDatoRespuestaFk,
                        descripcion: q.tipoDatoRespuesta,
                    },
                    typeFk: q.tipoDatoRespuestaFk,
                    question: q.descripcion,
                    answer: q.respuestaDefault ?? '',
                    feminineOnly: q.sexoFk === 2 ? 1 : 0,
                    options: q.opcionesDisponibles.map((o) => ({
                        id: o.encuestaOpcionId,
                        label: o.texto,
                        value: String(o.valor),
                        esDefault: o.isDefault,
                        motivoRechazoFk: o.motivosRechazo?.motivoRechazoFk ?? 0,
                    })),
                })),
            }),
        ),
    }),
    toApiComplete: (data: _EncuestaCompleteMapped): _EncuestaCompleteBodyRequest => ({
        encuesta: {
            encuestaId: data.selectedEncuesta.encuestaId,
        },
        secciones: data.seccionesAgregadas.map((s) => ({
            encuestaSeccionId: typeof s.id === 'string' ? 0 : s.id,
            descripcion: s.seccionName,
            sexoFk: s.sexoFk === 1 ? 2 : null,
            encuestaSeccionCatalogoFk: Number(s.encuestaSeccionCatalogoFk),
            preguntas: s.questions.map((q) => ({
                encuestaPreguntaId: typeof q.id === 'string' ? 0 : q.id,
                descripcion: q.question,
                sexoFk: q.feminineOnly === 1 ? 2 : null,
                tipoDatoRespuestaFk: q.type.id,
                respuestaDefault: typeof q.answer === 'string' ? q.answer : null,
                opciones: q.options.map((o) => ({
                    id: typeof o.id === 'string' ? 0 : o.id,
                    texto: o.label,
                    valor: Number(o.value),
                    esDefault: o.esDefault,
                    motivoRechazoFk:
                        Number(o.motivoRechazoFk) === 0 ? null : Number(o.motivoRechazoFk),
                })),
            })),
        })),
    }),
};
