import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { useDispatch } from 'react-redux';

import { actions } from 'store/slices';
import { FormField } from 'components/Form/FormField';
import Button from 'components/Button';
import Form from 'components/Form';
import { Input } from 'components/Input';
import type { _FormControlCodigoProps } from 'models/administracion/catalogos/controlCodigo';
import { schemaControlCodigo, type _SchemaControlCodigo } from './schemaControlCodigo';

type FormControlCodigoInternalProps = _FormControlCodigoProps & {
    controlFk: number;
};

export const FormControlCodigo = ({
    onClose,
    catalog,
    controlFk,
}: FormControlCodigoInternalProps) => {
    const dispatch = useDispatch();

    const methods = useForm({
        resolver: zodResolver(schemaControlCodigo),
        defaultValues: {
            controlFk: catalog?.controlFk ?? controlFk,
            codigo: catalog?.codigo ?? '',
            descripcion: catalog?.descripcion ?? '',
            media: catalog?.media ?? 0,
            desviacion: catalog?.desviacion ?? 0,
        },
    });

    const onSubmit = (data: _SchemaControlCodigo) => {
        if (catalog) {
            dispatch(
                actions.administracion.catalogos.controlCodigoActions.updateControlCodigo({
                    catalogItemId: catalog.codigoId,
                    ...data,
                }),
            );
        } else {
            dispatch(actions.administracion.catalogos.controlCodigoActions.addControlCodigo(data));
        }

        onClose();
    };

    return (
        <Form methods={methods} onSubmit={(data: _SchemaControlCodigo) => onSubmit(data)}>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
                <FormField component={Input} name="codigo" label="Codigo" placeholder="Codigo" />
                <FormField
                    component={Input}
                    name="descripcion"
                    label="Descripcion"
                    placeholder="Descripcion"
                />
                <FormField component={Input} name="media" label="Media" type="number" />
                <FormField
                    component={Input}
                    name="desviacion"
                    label="Desviacion estandar"
                    type="number"
                />
            </div>
            <div className="flex justify-end mt-3">
                <Button text="Guardar" type="submit" className="min-w-28" />
            </div>
        </Form>
    );
};
