import { useDispatch, useSelector } from 'react-redux';

import { actions } from 'store/slices';
import { PreguntaEncuesta } from './preguntaEncuesta';
import { SeccionEncuesta } from './seccionEncuesta';
import type { RootState } from 'store/index';

export const Encuesta = () => {
    const dispatch = useDispatch();

    const { nombreEncuesta, secciones } = useSelector(
        (store: RootState) => store.historiaClinica.encuesta,
    );
    const { respuestaEncuesta } = useSelector((store: RootState) => store.historiaClinica);

    return (
        <>
            <SeccionEncuesta alignItemsCenter sectionName={nombreEncuesta} />
            <div className="columns-2 gap-0">
                {secciones.map((encuestas) => (
                    <div key={encuestas.encuestaSeccionId}>
                        <SeccionEncuesta sectionName={encuestas.descripcion} />
                        {encuestas.preguntas.map((pregunta) => {
                            const respuesta = pregunta.respuestas?.[0];

                            return (
                                <PreguntaEncuesta
                                    key={pregunta.encuestaPreguntaId}
                                    pregunta={pregunta}
                                    onChange={(value) => {
                                        if (!respuesta) return;

                                        const normalizedValue =
                                            value && typeof value === 'object'
                                                ? value
                                                : {
                                                      encuestaOpcionFk: null,
                                                      valor: value,
                                                  };

                                        dispatch(
                                            actions.historiaClinica.setRespuesta({
                                                encuestaRespuestaId: respuesta.encuestaRespuestaId,
                                                encuestaOpcionFk: normalizedValue.encuestaOpcionFk,
                                                valor: normalizedValue.valor,
                                            }),
                                        );
                                    }}
                                    value={
                                        respuesta
                                            ? respuestaEncuesta[respuesta.encuestaRespuestaId]
                                            : undefined
                                    }
                                />
                            );
                        })}
                    </div>
                ))}
            </div>
        </>
    );
};
