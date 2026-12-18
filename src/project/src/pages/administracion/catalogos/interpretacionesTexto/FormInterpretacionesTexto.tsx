import { zodResolver } from '@hookform/resolvers/zod';

import { useForm } from 'react-hook-form';
import { useDispatch, useSelector } from 'react-redux';

import { actions } from 'store/slices';
import { FormField } from 'components/Form/FormField';
import {
    schemaInterpretacionesTexto,
    type _InterpretacionesTextoFormInput,
    type _InterpretacionesTextoFormOutput,
} from './schemaInterpretacionesTexto';
import Button from 'components/Button';
import Form from 'components/Form';
import type { _FormInterpretacionesTextoProps } from 'models/administracion/catalogos/interpretacionesTexto';
import { SelectConBusqueda } from 'components/Select/SelectConBusqueda';
import type { RootState } from 'store/index';
import { Input } from 'components/Input';

export const FormInterpretacionesTexto = ({
    onClose,
    catalog,
}: _FormInterpretacionesTextoProps) => {
    const dispatch = useDispatch();

    const { reglasInterpretacionesCombo } = useSelector(
        (state: RootState) => state.administracion.catalogos.reglasInterpretacionesReducer,
    );

    const methods = useForm<_InterpretacionesTextoFormInput, unknown, _InterpretacionesTextoFormOutput>({
        resolver: zodResolver(schemaInterpretacionesTexto),
        defaultValues: {
            reglaInterpretacionFk: catalog?.reglaInterpretacionFk ?? 0,
            valorTextoReferencia: catalog?.valorTextoReferencia ?? '',
        },
    });

    const onSubmit = (data: _InterpretacionesTextoFormOutput) => {
        if (catalog) {
            dispatch(
                actions.administracion.catalogos.interpretacionesTextoActions.updateInterpretacionesTexto(
                    {
                        catalogItemId: catalog.interpretacionesTextoId,
                        ...data,
                    },
                ),
            );
            onClose();
        } else {
            dispatch(
                actions.administracion.catalogos.interpretacionesTextoActions.addInterpretacionesTexto(
                    data,
                ),
            );
            onClose();
        }
    };

    return (
        <Form
            methods={methods}
            onSubmit={(data: _InterpretacionesTextoFormOutput) => onSubmit(data)}>
            <div className="grid grid-cols-1 md:grid-cols-2 auto-rows-auto gap-2 mt-0">
                <FormField
                    component={SelectConBusqueda}
                    name="reglaInterpretacionFk"
                    label="Regla de interpretación"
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
                    name="valorTextoReferencia"
                    label="Valor Texto Referencia"
                />
            </div>
            <div className="flex justify-end">
                <Button text={'Guardar'} type="submit" className="min-w-28" />
            </div>
        </Form>
    );
};
