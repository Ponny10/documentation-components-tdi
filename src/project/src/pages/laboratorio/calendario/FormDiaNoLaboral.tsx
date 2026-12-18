import { useEffect } from 'react';

import { useDispatch, useSelector } from 'react-redux';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';

import Form from 'components/Form';
import { actions } from 'store/slices';
import { FormField } from 'components/Form/FormField';
import { SelectConBusqueda } from 'components/Select/SelectConBusqueda';
import {
    schemaDiasNoLaborales,
    type _SchemaDiasNoLaborales,
    type DiasNoLaboralesFormInput,
    type DiasNoLaboralesFormOutput,
} from './schemaDiaNoLaboral';
import Button from 'components/Button';
import { Input } from 'components/Input';
import type { _Dia, _TipoDia } from 'models/laboratorio/calendario';
import type { _Option } from 'models/components/select';
import type { RootState } from 'store/index';

type _FormDiaNoLaboralProps = {
    selectedDay: _Dia;
    setIsModalOpen: () => void;
    turnoId: number;
};

export const FormDiaNoLaboral = ({
    selectedDay,
    setIsModalOpen,
    turnoId,
}: _FormDiaNoLaboralProps) => {
    const { listTipoDiaNoLaboral } = useSelector(
        (state: RootState) => state.laboratorio.calendario,
    );
    const dispatch = useDispatch();

    useEffect(() => {
        dispatch(actions.laboratorio.calendario.getTipoDiasNoLaborales());
    }, []);

    const methods = useForm<DiasNoLaboralesFormInput, unknown, DiasNoLaboralesFormOutput>({
        resolver: zodResolver(schemaDiasNoLaborales),
        defaultValues: {
            descripcion: selectedDay.diaNoLaboral?.descripcion ?? '',
            fechaFin: selectedDay.fecha ?? new Date(),
            fechaInicio: selectedDay.fecha ?? new Date(),
            maxDonadores: selectedDay.maximoDonadores ?? undefined,
            tipoDiaFk: selectedDay.tipoDia.tipoDiaId ?? 0,
            turnoFk: turnoId,
        },
    });

    const onSubmit = (data: DiasNoLaboralesFormOutput) => {
        if (selectedDay.diaNoLaboral) {
            dispatch(
                actions.laboratorio.calendario.updateDiaNoLaboral({
                    id: selectedDay.diaNoLaboral.diaNoLaboralId,
                    descripcion: data.descripcion,
                    maxDonadores: data.tipoDiaFk === 3 ? data.maxDonadores : undefined,
                }),
            );
            setIsModalOpen();
        } else {
            dispatch(
                actions.laboratorio.calendario.addDiaNoLaboral({
                    ...data,
                    fechaFin: new Date(data.fechaFin).toISOString(),
                    fechaInicio: new Date(data.fechaInicio).toISOString(),
                    maxDonadores: data.tipoDiaFk === 3 ? (data.maxDonadores ?? null) : null,
                }),
            );
            setIsModalOpen();
        }
    };

    const { tipoDiaFk } = methods.watch();

    useEffect(() => {
        if (selectedDay.tipoDia) {
            methods.setValue('tipoDiaFk', selectedDay.tipoDia.tipoDiaId);
        }
    }, [selectedDay.tipoDia.tipoDiaId, methods]);

    return (
        <Form methods={methods} onSubmit={(data: DiasNoLaboralesFormOutput) => onSubmit(data)}>
            <div className="grid grid-cols-1 gap-2">
                <FormField
                    component={SelectConBusqueda}
                    label="Tipo día"
                    name="tipoDiaFk"
                    options={
                        listTipoDiaNoLaboral
                            ? listTipoDiaNoLaboral.map(
                                  (tipoDia): _Option => ({
                                      label: tipoDia.descripcion,
                                      value: tipoDia.tipoDiaId,
                                  }),
                              )
                            : []
                    }
                />
                <FormField component={Input} name="descripcion" label="Descripción" />
                {tipoDiaFk === 3 && (
                    <FormField
                        component={Input}
                        name="maxDonadores"
                        label="Número de donadores"
                        type="number"
                    />
                )}
            </div>
            <div className="flex justify-end gap-2 mt-2">
                {selectedDay.diaNoLaboral === null ? (
                    <></>
                ) : (
                    <Button
                        text={'Eliminar'}
                        type="button"
                        typeButton="danger"
                        onClick={() => {
                            dispatch(
                                actions.laboratorio.calendario.deleteDiaNoLaboral(
                                    selectedDay.diaNoLaboral!.diaNoLaboralId,
                                ),
                            );
                            setIsModalOpen();
                        }}
                        className="min-w-28"
                    />
                )}
                <Button
                    text={selectedDay.diaNoLaboral === null ? 'Agregar' : 'Actualizar'}
                    type="submit"
                    className="min-w-28"
                />
            </div>
        </Form>
    );
};
