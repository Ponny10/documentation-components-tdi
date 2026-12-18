import { useEffect, useMemo, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';

import Checkbox from 'components/CheckBox';
import { Input } from 'components/Input';
import { SelectConBusqueda } from 'components/Select/SelectConBusqueda';
import { TextArea } from 'components/TextArea';
import { Text } from 'components/Text';
import { Header } from 'src/shared/bancoDeSangre/Header';
import type { RootState } from 'store/index';
import { actions } from 'store/slices';
import { calcularSangre } from 'src/utils/calcularSangre';

type _InspeccionFisicaProps = {
    ingresoId: number;
};

const MEDIDA_ALTURA_FK = 1;
const MEDIDA_PESO_FK = 2;

export const InspeccionFisica = ({ ingresoId }: _InspeccionFisicaProps) => {
    const dispatch = useDispatch();

    const [rechazado, setRechazado] = useState(false);

    const { mediciones, medidasEditadas, motivoRechazo, motivoRechazoList, tipoRechazoList } =
        useSelector((state: RootState) => state.historiaClinica);

    const { donador } = useSelector((state: RootState) => state.historiaClinica);

    const pesoValue = useMemo(() => {
        const item = Object.values(medidasEditadas).find((m) => m.medidasFk === MEDIDA_PESO_FK);
        return item?.respuesta ?? null;
    }, [medidasEditadas]);

    const alturaValue = useMemo(() => {
        const item = Object.values(medidasEditadas).find((m) => m.medidasFk === MEDIDA_ALTURA_FK);
        return item?.respuesta ?? null;
    }, [medidasEditadas]);

    const peso = Number(pesoValue);
    const altura = Number(alturaValue);

    const volumenSangre =
        !pesoValue || !alturaValue || Number.isNaN(peso) || Number.isNaN(altura)
            ? mediciones.sangreLts
            : Number(calcularSangre(altura, peso, donador.sexoFk ?? 0).toFixed(2));

    const motivoRechazoValue =
        typeof motivoRechazo.motivoRechazo === 'object'
            ? motivoRechazo.motivoRechazo?.id
            : motivoRechazo.motivoRechazo;
    const tipoRechazoValue = motivoRechazo.tipoRechazo ?? '';
    const tipoRechazoSeleccionado = tipoRechazoList.find(
        ({ id }) => id === Number(tipoRechazoValue),
    );
    const esTemporal =
        tipoRechazoSeleccionado?.descripcion
            .normalize('NFD')
            .replace(/[\u0300-\u036f]/g, '')
            .toUpperCase() === 'TEMPORAL';

    useEffect(() => {
        dispatch(actions.historiaClinica.getTipoRechazo());
    }, [dispatch, ingresoId]);

    useEffect(() => {
        setRechazado(Boolean(motivoRechazo.rechazado ?? motivoRechazoValue));
    }, [motivoRechazoValue, motivoRechazo.rechazado]);

    return (
        <div className="flex min-w-90 flex-col gap-2">
            <div className="flex flex-col gap-2">
                <Text
                    text="Volumen de sangre "
                    className="text-base-700 font-medium text-sm"
                    type="p"
                    custom
                />
                <Text text={`${volumenSangre} Lts`} className="text-sm text-base-700" custom />
            </div>
            <Header text="Inspección física" />
            <div className="flex flex-row gap-2">
                <Checkbox
                    name="primeraVez"
                    checked={motivoRechazo.tipoDonador.id === 1}
                    label="Primera vez"
                    onChange={() => dispatch(actions.historiaClinica.setTipoDonador(1))}
                />
                <Checkbox
                    name="regular"
                    checked={motivoRechazo.tipoDonador.id === 2}
                    label="Regular"
                    onChange={() => dispatch(actions.historiaClinica.setTipoDonador(2))}
                />
                <Checkbox
                    name="repeticion"
                    checked={motivoRechazo.tipoDonador.id === 4}
                    label="Repetición"
                    onChange={() => dispatch(actions.historiaClinica.setTipoDonador(4))}
                />
            </div>
            <SelectConBusqueda
                disabled
                value={1}
                options={[{ label: 'Sangre total', value: 1 }]}
                label="Tipo donación (Extracción)"
            />
            <Checkbox
                name="rechazado"
                checked={rechazado}
                label="Rechazado"
                onChange={(checked) => {
                    setRechazado(checked);
                    dispatch(
                        actions.historiaClinica.setMotivoRechazo({
                            ...motivoRechazo,
                            rechazado: checked,
                        }),
                    );
                    if (!checked) {
                        dispatch(actions.historiaClinica.resetMotivoRechazo());
                    }
                }}
            />
            {rechazado && (
                <>
                    <Text
                        className="text-xs font-medium text-error"
                        custom
                        text="* Campos obligatorios para registrar el rechazo."
                    />
                    <SelectConBusqueda
                        options={
                            tipoRechazoList
                                ? tipoRechazoList.map(({ descripcion, id }) => ({
                                      label: descripcion,
                                      value: id,
                                  }))
                                : []
                        }
                        label="Tipo de rechazo"
                        required
                        error={!tipoRechazoValue ? 'El tipo de rechazo es obligatorio.' : undefined}
                        onChange={(value) => {
                            dispatch(
                                actions.historiaClinica.setMotivoRechazo({
                                    ...motivoRechazo,
                                    rechazado: true,
                                    tipoRechazo: value ? Number(value) : null,
                                    motivoRechazo: null,
                                    ingreso: {
                                        ...motivoRechazo.ingreso,
                                        diasRechazo: null,
                                    },
                                }),
                            );
                            if (value) {
                                dispatch(
                                    actions.historiaClinica.getMotivosRechazoPorTipo(Number(value)),
                                );
                            } else {
                                dispatch(actions.historiaClinica.setMotivosRechazo([]));
                            }
                        }}
                        value={tipoRechazoValue}
                    />
                    <SelectConBusqueda
                        disabled={!tipoRechazoValue}
                        options={motivoRechazoList.map(({ descripcion, id }) => ({
                            label: descripcion,
                            value: id,
                        }))}
                        label="Motivo de rechazo"
                        required
                        error={
                            !motivoRechazoValue ? 'El motivo de rechazo es obligatorio.' : undefined
                        }
                        onChange={(value) =>
                            dispatch(
                                actions.historiaClinica.setMotivoRechazo({
                                    ...motivoRechazo,
                                    rechazado: true,
                                    motivoRechazo: value ? Number(value) : null,
                                }),
                            )
                        }
                        value={motivoRechazoValue ?? ''}
                    />
                    {esTemporal && (
                        <Input
                            name="diasRechazo"
                            type="text"
                            inputMode="numeric"
                            pattern="[1-9][0-9]*"
                            required
                            error={
                                !Number.isSafeInteger(Number(motivoRechazo.ingreso.diasRechazo)) ||
                                Number(motivoRechazo.ingreso.diasRechazo) <= 0
                                    ? 'Campo requerido para un rechazo temporal.'
                                    : undefined
                            }
                            label="Días de rechazo"
                            onChange={(e) => {
                                const { value } = e.target;
                                if (
                                    value !== '' &&
                                    (!/^[1-9]\d*$/.test(value) ||
                                        !Number.isSafeInteger(Number(value)))
                                )
                                    return;
                                dispatch(
                                    actions.historiaClinica.setMotivoRechazo({
                                        ...motivoRechazo,
                                        ingreso: {
                                            ...motivoRechazo.ingreso,
                                            diasRechazo: value === '' ? null : Number(value),
                                        },
                                    }),
                                );
                            }}
                            value={motivoRechazo.ingreso.diasRechazo ?? ''}
                        />
                    )}
                    <Input
                        name="complemento"
                        type="text"
                        label="Complemento rechazo"
                        onChange={(e) =>
                            dispatch(
                                actions.historiaClinica.setMotivoRechazo({
                                    ...motivoRechazo,
                                    ingreso: {
                                        ...motivoRechazo.ingreso,
                                        complemento: e.target.value,
                                    },
                                }),
                            )
                        }
                        value={motivoRechazo.ingreso.complemento ?? ''}
                    />
                </>
            )}
            <TextArea
                name="comentarios"
                label="Comentarios"
                onChange={(e) =>
                    dispatch(
                        actions.historiaClinica.setMotivoRechazo({
                            ...motivoRechazo,
                            ingreso: {
                                ...motivoRechazo.ingreso,
                                comentarios: e.target.value,
                            },
                        }),
                    )
                }
                value={motivoRechazo.ingreso.comentarios ?? ''}
            />
        </div>
    );
};
