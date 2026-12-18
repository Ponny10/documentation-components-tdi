import DatePickerInput from 'components/DatePicker';
import { Input } from 'components/Input';
import { RadioButton } from 'components/RadioButton';
import { Text } from 'components/Text';
import type { _Pregunta, _Respuesta } from 'models/historiaClinica';
import { useSelector } from 'react-redux';
import type { RootState } from 'src/store/slices';

type _PreguntaEncuestaValue = Omit<_Respuesta, 'encuestaRespuestaId'>;

export interface _PreguntaEncuestaProps {
    onChange: (value: _PreguntaEncuestaValue) => void;
    pregunta: _Pregunta;
    value?: _Respuesta;
}

export const PreguntaEncuesta = ({ onChange, pregunta, value }: _PreguntaEncuestaProps) => {
    const { encuesta } = useSelector((state: RootState) => state.historiaClinica);

    return (
        <div className="flex flex-row">
            <Text text={pregunta.descripcion} custom className="flex-1 text-sm text-base-700 p-2" />
            <div className="flex flex-1 gap-2">
                {pregunta.tipoDatoRespuestaFk === 1 && (
                    <Input
                        className="flex flex-1"
                        name={pregunta.descripcion}
                        onChange={(e) =>
                            onChange({
                                encuestaOpcionFk: null,
                                valor: e.target.value,
                            })
                        }
                        value={value?.valor?.toString() ?? ''}
                        width="95%"
                    />
                )}
                {pregunta.tipoDatoRespuestaFk === 2 &&
                    pregunta.opcionesDisponibles.map((opcion) => (
                        <RadioButton
                            key={opcion.encuestaOpcionId}
                            disabled={!!encuesta.usuarioValidoFk}
                            label={opcion.texto}
                            value={String(opcion.encuestaOpcionId)}
                            name={`pregunta-${pregunta.encuestaPreguntaId}`}
                            checked={value?.encuestaOpcionFk === opcion.encuestaOpcionId}
                            onChange={() =>
                                onChange({
                                    encuestaOpcionFk: opcion.encuestaOpcionId,

                                    valor: opcion.valor,
                                })
                            }
                        />
                    ))}
                {pregunta.tipoDatoRespuestaFk === 5 && (
                    <Input
                        className="flex flex-1"
                        name={pregunta.descripcion}
                        onChange={(e) =>
                            onChange({
                                encuestaOpcionFk: null,
                                valor: e.target.value === '' ? null : e.target.value,
                            })
                        }
                        type="number"
                        value={value?.valor?.toString() ?? ''}
                        width="95%"
                    />
                )}
                {pregunta.tipoDatoRespuestaFk === 6 && (
                    <DatePickerInput
                        name={pregunta.descripcion}
                        value={value?.valor ? new Date(value.valor) : null}
                        onChange={(date) =>
                            onChange({
                                encuestaOpcionFk: null,
                                valor: date,
                            })
                        }
                    />
                )}
            </div>
        </div>
    );
};
