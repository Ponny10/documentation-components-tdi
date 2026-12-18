import { zodResolver } from '@hookform/resolvers/zod';

import { useForm } from 'react-hook-form';
import { useDispatch, useSelector } from 'react-redux';

import { actions } from 'store/slices';
import { FormField } from 'components/Form/FormField';
import {
    schemaInterpretacionesRango,
    type _InterpretacionesRangoFormInput,
    type _InterpretacionesRangoFormOutput,
} from './schemaInterpretacionesRango';
import Button from 'components/Button';
import Form from 'components/Form';
import type { _FormInterpretacionesRangoProps } from 'models/administracion/catalogos/interpretacionesRango';
import { Input } from 'components/Input';
import type { RootState } from 'store/index';
import { SelectConBusqueda } from 'components/Select/SelectConBusqueda';

export const FormInterpretacionesRango = ({
    onClose,
    catalog,
}: _FormInterpretacionesRangoProps) => {
    const dispatch = useDispatch();

    const { reglasInterpretacionesCombo } = useSelector(
        (state: RootState) => state.administracion.catalogos.reglasInterpretacionesReducer,
    );

    const methods = useForm<_InterpretacionesRangoFormInput, unknown, _InterpretacionesRangoFormOutput>({
        resolver: zodResolver(schemaInterpretacionesRango),
        defaultValues: {
            reglaInterpretacionFk: catalog?.reglaInterpretacionFk ?? 0,
            valorMinimoReferencia: catalog?.valorMinimoReferencia ?? 0,
            valorMaximoReferencia: catalog?.valorMaximoReferencia ?? 0,
            valorMinimoGrisReferencia: catalog?.valorMinimoGrisReferencia ?? 0,
            valorMaximoGrisReferencia: catalog?.valorMaximoGrisReferencia ?? 0,
        },
    });

    const onSubmit = (data: _InterpretacionesRangoFormOutput) => {
        if (catalog) {
            dispatch(
                actions.administracion.catalogos.interpretacionesRangoActions.updateInterpretacionesRango(
                    {
                        catalogItemId: catalog.interpretacionesRangoId,
                        ...data,
                    },
                ),
            );
            onClose();
        } else {
            dispatch(
                actions.administracion.catalogos.interpretacionesRangoActions.addInterpretacionesRango(
                    data,
                ),
            );
            onClose();
        }
    };

    return (
        <Form
            methods={methods}
            onSubmit={(data: _InterpretacionesRangoFormOutput) => onSubmit(data)}>
            <div className="grid grid-cols-1 md:grid-cols-2 auto-rows-auto gap-2 mt-0">
                {
                    // TODO: Quitar select y agregar un modal para un componente con detalles de reglas
                }
                <FormField
                    component={SelectConBusqueda}
                    name="reglaInterpretacionFk"
                    label="Regla de Interpretación"
                    options={
                        reglasInterpretacionesCombo
                            ? reglasInterpretacionesCombo.data.map((item) => ({
                                  label: item.descripcion,
                                  value: item.id,
                              }))
                            : []
                    }
                />
                <FormField
                    component={Input}
                    name="valorMinimoReferencia"
                    label="Valor mínimo de referencia"
                    type="number"
                />
                <FormField
                    component={Input}
                    name="valorMaximoReferencia"
                    label="Valor máximo de referencia"
                    type="number"
                />
                <FormField
                    component={Input}
                    name="valorMinimoGrisReferencia"
                    label="Valor mínimo gris de referencia"
                    type="number"
                />
                <FormField
                    component={Input}
                    name="valorMaximoGrisReferencia"
                    label="Valor máximo gris de referencia"
                    type="number"
                />
            </div>
            <div className="flex justify-end">
                <Button text={'Guardar'} type="submit" className="min-w-28" />
            </div>
        </Form>
    );
};
