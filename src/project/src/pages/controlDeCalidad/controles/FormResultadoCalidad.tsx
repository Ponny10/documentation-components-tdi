import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { useDispatch } from 'react-redux';

import { actions } from 'store/slices';
import { FormField } from 'components/Form/FormField';
import Button from 'components/Button';
import Form from 'components/Form';
import { Input } from 'components/Input';
import type { _FormResultadoCalidadProps } from 'models/administracion/catalogos/resultadoCalidad';
import { schemaResultadoCalidad, type _SchemaResultadoCalidad } from './schemaResultadoCalidad';

type FormResultadoCalidadInternalProps = _FormResultadoCalidadProps & {
    calidadResultadoFk: number;
};

const toDateTimeLocalValue = (value?: string | Date | null) => {
    const date = value ? new Date(value) : new Date();
    const pad = (number: number) => String(number).padStart(2, '0');

    return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}T${pad(date.getHours())}:${pad(date.getMinutes())}`;
};

export const FormResultadoCalidad = ({
    onClose,
    catalog,
    calidadResultadoFk,
}: FormResultadoCalidadInternalProps) => {
    const dispatch = useDispatch();

    const methods = useForm({
        resolver: zodResolver(schemaResultadoCalidad),
        defaultValues: {
            calidadResultadoFk: catalog?.calidadResultadoFk ?? calidadResultadoFk,
            fecha: toDateTimeLocalValue(catalog?.fecha),
            resultado: catalog?.resultado ?? '',
        },
    });

    const onSubmit = (data: _SchemaResultadoCalidad) => {
        if (catalog) {
            dispatch(
                actions.administracion.catalogos.resultadoCalidadActions.updateResultadoCalidad({
                    catalogItemId: catalog.resultadoCalidadId,
                    ...data,
                }),
            );
        } else {
            dispatch(
                actions.administracion.catalogos.resultadoCalidadActions.addResultadoCalidad(data),
            );
        }

        onClose();
    };

    return (
        <Form methods={methods} onSubmit={(data: _SchemaResultadoCalidad) => onSubmit(data)}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <FormField component={Input} name="fecha" label="Fecha y hora" type="datetime-local" />
                <FormField component={Input} name="resultado" label="Resultado" type="number" />
            </div>
            <div className="flex justify-end mt-3">
                <Button text="Guardar" type="submit" className="min-w-28" />
            </div>
        </Form>
    );
};
