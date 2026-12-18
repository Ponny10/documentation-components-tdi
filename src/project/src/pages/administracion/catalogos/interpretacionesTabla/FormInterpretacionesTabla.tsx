import { zodResolver } from '@hookform/resolvers/zod';

import { useForm } from 'react-hook-form';
import { useDispatch, useSelector } from 'react-redux';

import { actions } from 'store/slices';
import { FormField } from 'components/Form/FormField';
import {
    schemaInterpretacionesTabla,
    type _InterpretacionesTablaFormInput,
    type _InterpretacionesTablaFormOutput,
} from './schemaInterpretacionesTabla';
import Button from 'components/Button';
import Form from 'components/Form';
import type { _FormInterpretacionesTablaProps } from 'models/administracion/catalogos/interpretacionesTabla';
import { Input } from 'components/Input';
import type { RootState } from 'store/index';
import { SelectConBusqueda } from 'components/Select/SelectConBusqueda';

export const FormInterpretacionesTabla = ({
    onClose,
    catalog,
}: _FormInterpretacionesTablaProps) => {
    const dispatch = useDispatch();

    const { reglasInterpretacionesCombo } = useSelector(
        (state: RootState) => state.administracion.catalogos.reglasInterpretacionesReducer,
    );

    const methods = useForm<_InterpretacionesTablaFormInput, unknown, _InterpretacionesTablaFormOutput>({
        resolver: zodResolver(schemaInterpretacionesTabla),
        defaultValues: {
            reglaInterpretacionFk: catalog?.reglaInterpretacionFk ?? 0,
            valorTablaReferencia: catalog?.valorTablaReferencia ?? '',
        },
    });

    const onSubmit = (data: _InterpretacionesTablaFormOutput) => {
        if (catalog) {
            dispatch(
                actions.administracion.catalogos.interpretacionesTablaActions.updateInterpretacionesTabla(
                    {
                        catalogItemId: catalog.interpretacionesTablaId,
                        ...data,
                    },
                ),
            );
            onClose();
        } else {
            dispatch(
                actions.administracion.catalogos.interpretacionesTablaActions.addInterpretacionesTabla(
                    data,
                ),
            );
            onClose();
        }
    };

    return (
        <Form
            methods={methods}
            onSubmit={(data: _InterpretacionesTablaFormOutput) => onSubmit(data)}>
            <div className="grid grid-cols-1 md:grid-cols-2 auto-rows-auto gap-2 mt-0">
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
                    name="valorTablaReferencia"
                    label="Valor de tabla de referencia"
                />
            </div>
            <div className="flex justify-end">
                <Button text={'Guardar'} type="submit" className="min-w-28" />
            </div>
        </Form>
    );
};
