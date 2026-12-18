import { Controller, type Control, type FieldErrors, type UseFormTrigger } from 'react-hook-form';

import { actions } from 'store/slices';
import Checkbox from 'components/CheckBox';
import DatePickerInput from 'components/DatePicker';
import { Input } from 'components/Input';
import lowerFirst from 'src/utils/lowerFirst';
import { MEDIDA_FK } from './mediciones/mediciones.constants';
import type { _ExploracionHCRespuesta, _MedidaHCRespuesta } from 'models/historiaClinica';
import type { _MedicionesFormValues } from './mediciones/mediciones.schema';
import type { _OrderColumns } from 'models/administracion/catalogos/baseCatalog';
import type { AppDispatch } from 'store/index';

type _ColumnsProps = {
    dispatch: AppDispatch;
    orderColumns: _OrderColumns[];
    control?: Control<_MedicionesFormValues>;
    errors?: FieldErrors<_MedicionesFormValues>;
    trigger?: UseFormTrigger<_MedicionesFormValues>;
    bloquearConteosVacios?: boolean;
    fechasBloqueadas?: Set<number>;
};

const buildMedidaPayload = (row: _MedidaHCRespuesta, respuesta: string | null) => ({
    medidasRespuestasId: row.medidasRespuestasId,
    respuesta,
    fechaCreo: row.fechaCreo,
    fechaModifico: row.fechaModifico,
    ingreso: row.ingreso,
    ingresoFk: row.ingresoFk,
    tipoDato: row.tipoDato,
    tipoDatoFk: row.tipoDatoFk,
    usuarioCreo: row.usuarioCreo,
    usuarioCreoFk: row.usuarioCreoFk,
    usuarioModifico: row.usuarioModifico,
    usuarioModificoFk: row.usuarioModificoFk,
    medidasFk: row.medidasFk,
    medidas: row.medidas,
    sexoFk: row.sexoFk,
    sexo: row.sexo,
    unidadMedidaSimbolo: row.unidadMedidaSimbolo,
    orden: row.orden,
});

export const MedicionesColumns = ({
    dispatch,
    orderColumns,
    control,
    errors,
    trigger,
    bloquearConteosVacios = false,
    fechasBloqueadas,
}: _ColumnsProps) => {
    if (orderColumns === undefined) {
        return [];
    }

    const visibleColumnsOrder = [...orderColumns].sort((a, b) => a.orden - b.orden);
    const medidasObstetricas: number[] = [
        MEDIDA_FK.GESTAS,
        MEDIDA_FK.CESAREAS,
        MEDIDA_FK.PARTOS,
        MEDIDA_FK.ABORTOS,
    ];

    const mapperColumns = visibleColumnsOrder.map((col) => {
        if (col.nombre === 'respuesta') {
            return {
                ...col,
                accessor: col.nombre,
                width: '220px',
                header: col.field,
                render: (row: _MedidaHCRespuesta) => {
                    const fieldName = `respuestas.${row.medidasRespuestasId}` as const;
                    const fieldError = errors?.respuestas?.[row.medidasRespuestasId]?.message;
                    const esConteoObstetrico = medidasObstetricas.includes(row.medidasFk);
                    const esGestas = row.medidasFk === MEDIDA_FK.GESTAS;
                    const esDesglose = esConteoObstetrico && !esGestas;

                    if (!control) {
                        return null;
                    }

                    return (
                        <div className="w-[220px] min-w-[220px] max-w-[220px] min-h-14 pt-4 whitespace-normal break-words">
                            <Controller
                                name={fieldName}
                                control={control}
                                render={({ field }) => {
                                    const handleChange = (
                                        respuesta: string | boolean | number | null,
                                    ) => {
                                        field.onChange(respuesta);
                                        trigger?.(esConteoObstetrico ? undefined : fieldName);
                                        dispatch(
                                            actions.historiaClinica.setMedidaRespuesta(
                                                buildMedidaPayload(
                                                    row,
                                                    respuesta?.toString() ?? null,
                                                ),
                                            ),
                                        );
                                    };

                                    switch (row.tipoDato) {
                                        case 'BOOLEANO':
                                            return (
                                                <Checkbox
                                                    checked={Boolean(field.value)}
                                                    name={col.field}
                                                    label={field.value ? 'Si' : 'No'}
                                                    onChange={() => handleChange(!field.value)}
                                                />
                                            );
                                        case 'NUMERICO':
                                            return (
                                                <Input
                                                    name={col.field}
                                                    type="text"
                                                    inputMode={
                                                        esConteoObstetrico ? 'numeric' : 'decimal'
                                                    }
                                                    pattern={
                                                        esConteoObstetrico
                                                            ? '[0-9]*'
                                                            : '[0-9]+([.,][0-9]*)?'
                                                    }
                                                    value={(field.value as string) ?? ''}
                                                    error={fieldError}
                                                    disabled={
                                                        bloquearConteosVacios &&
                                                        esDesglose &&
                                                        (field.value === null ||
                                                            field.value === undefined ||
                                                            field.value === '')
                                                    }
                                                    onChange={(e) => {
                                                        const { value } = e.target;
                                                        const valido = esConteoObstetrico
                                                            ? (esGestas
                                                                  ? /^\d*$/
                                                                  : /^(?:[1-9]\d*)?$/
                                                              ).test(value)
                                                            : value === '' ||
                                                              /^\d+(?:[.,]\d*)?$/.test(value);
                                                        if (!valido) {
                                                            return;
                                                        }
                                                        handleChange(value);
                                                    }}
                                                    errorDisplay="tooltip"
                                                />
                                            );
                                        case 'FECHA':
                                            return (
                                                <DatePickerInput
                                                    name={col.field}
                                                    disabled={fechasBloqueadas?.has(row.medidasFk)}
                                                    value={
                                                        field.value
                                                            ? new Date(field.value as string)
                                                            : null
                                                    }
                                                    error={fieldError}
                                                    onChange={(date) =>
                                                        handleChange(date?.toISOString() ?? null)
                                                    }
                                                    errorDisplay="tooltip"
                                                />
                                            );
                                        default: {
                                            if (row.medidasFk === 145) {
                                                const [sistolica = '', diastolica = ''] = (
                                                    (field.value as string) ?? ''
                                                ).split('/');

                                                const handlePresionChange = (
                                                    nuevaSistolica: string,
                                                    nuevaDiastolica: string,
                                                ) => {
                                                    handleChange(
                                                        `${nuevaSistolica}/${nuevaDiastolica}`,
                                                    );
                                                };

                                                return (
                                                    <div className="flex justify-start items-center gap-x-6">
                                                        <Input
                                                            name={`${col.field}-sistolica`}
                                                            type="number"
                                                            value={sistolica}
                                                            error={fieldError}
                                                            onChange={(e) =>
                                                                handlePresionChange(
                                                                    e.target.value,
                                                                    diastolica,
                                                                )
                                                            }
                                                            errorDisplay="tooltip"
                                                        />
                                                        <span className="text-gray-500 text-3xl">
                                                            /
                                                        </span>
                                                        <Input
                                                            name={`${col.field}-diastolica`}
                                                            type="number"
                                                            value={diastolica}
                                                            error={fieldError}
                                                            onChange={(e) =>
                                                                handlePresionChange(
                                                                    sistolica,
                                                                    e.target.value,
                                                                )
                                                            }
                                                            errorDisplay="tooltip"
                                                        />
                                                    </div>
                                                );
                                            }

                                            return (
                                                <Input
                                                    name={col.field}
                                                    value={(field.value as string) ?? ''}
                                                    error={fieldError}
                                                    onChange={(e) => handleChange(e.target.value)}
                                                    errorDisplay="tooltip"
                                                />
                                            );
                                        }
                                    }
                                }}
                            />
                        </div>
                    );
                },
            };
        }

        return {
            ...col,
            accessor: lowerFirst(col.nombre),
            header: col.field,
        };
    });

    return mapperColumns;
};

export const ExploracionesColumns = ({ dispatch, orderColumns }: _ColumnsProps) => {
    if (orderColumns === undefined) {
        return [];
    }

    const visibleColumnsOrder = [...orderColumns].sort((a, b) => a.orden - b.orden);

    const mapperColumns = visibleColumnsOrder.map((col) => {
        if (col.nombre === 'respuesta') {
            return {
                ...col,
                accessor: col.nombre,
                header: col.field,
                render: (row: _ExploracionHCRespuesta) => {
                    console.log(row);
                    switch (row.tipoDato) {
                        case 'BOOLEANO':
                            return (
                                <Checkbox
                                    checked={row.respuesta}
                                    name={col.field}
                                    label={
                                        ['Abdomen', 'Torax', 'Piel', 'Mucosas'].includes(
                                            row.exploracion,
                                        )
                                            ? row.respuesta
                                                ? 'Abnormal'
                                                : 'Normal'
                                            : row.respuesta
                                              ? 'Si'
                                              : 'No'
                                    }
                                    onChange={(checked) =>
                                        dispatch(
                                            actions.historiaClinica.setExploracionRespuesta({
                                                exploracion: row.exploracion,
                                                exploracionFk: row.exploracionFk,
                                                exploracionRespuestaId: row.exploracionRespuestaId,
                                                fechaCreo: row.fechaCreo,
                                                fechaModifico: row.fechaModifico,
                                                ingreso: row.ingreso,
                                                ingresoFk: row.ingresoFk,
                                                respuesta: checked,
                                                tipoDato: row.tipoDato,
                                                tipoDatoFk: row.tipoDatoFk,
                                                usuarioCreo: row.usuarioCreo,
                                                usuarioCreoFk: row.usuarioCreoFk,
                                                usuarioModifico: row.usuarioModifico,
                                                usuarioModificoFk: row.usuarioModificoFk,
                                            }),
                                        )
                                    }
                                />
                            );
                        default:
                            return <></>;
                    }
                },
            };
        }

        return {
            ...col,
            accessor: lowerFirst(col.nombre),
            header: col.field,
            width:
                col.nombre === 'Descripcion'
                    ? '240px'
                    : col.nombre === 'UsuarioCreo' || col.nombre === 'UsuarioModifico'
                      ? '180px'
                      : col.nombre === 'FechaCreo' || col.nombre === 'FechaModifico'
                        ? '120px'
                        : '',
        };
    });

    return mapperColumns;
};
