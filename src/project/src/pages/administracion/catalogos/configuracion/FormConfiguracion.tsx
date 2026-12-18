import { zodResolver } from '@hookform/resolvers/zod';

import { useForm } from 'react-hook-form';
import { useDispatch } from 'react-redux';
import { actions } from 'store/slices';
import type { _FormConfiguracionProps } from 'models/administracion/catalogos/configuracion';
import { schemaConfiguracion, type _SchemaConfiguracion } from './schemaConfiguracion';
import { Input } from 'components/Input';
import { FormField } from 'components/Form/FormField';
import Button from 'components/Button';
import Form from 'components/Form';

export const FormConfiguracion = ({ onClose, catalog }: _FormConfiguracionProps) => {
    const dispatch = useDispatch();

    const methods = useForm({
        resolver: zodResolver(schemaConfiguracion),
        defaultValues: {
            valor: catalog?.valor ?? '',
        },
    });

    const onSubmit = (data: _SchemaConfiguracion) => {
        if (!catalog) return;

        dispatch(
            actions.administracion.catalogos.configuracionActions.updateConfiguracion({
                catalogItemId: catalog.configuracionId,
                ...data,
            }),
        );
        onClose();
    };

    return (
        <Form methods={methods} onSubmit={(data: _SchemaConfiguracion) => onSubmit(data)}>
            <div className="grid grid-cols-3 auto-rows-auto gap-2 mt-0">
                <Input
                    name="clave"
                    label="Clave"
                    value={catalog?.clave ?? ''}
                    disabled
                    className="col-span-1"
                />
                <Input
                    name="descripcion"
                    label="Descripción"
                    value={catalog?.descripcion ?? ''}
                    disabled
                    className="col-span-2"
                />
                <FormField
                    component={Input}
                    name="valor"
                    label="Valor"
                    placeholder="Valor de la configuración"
                    className="col-span-3"
                />
                <Input
                    name="comentarios"
                    label="Comentarios"
                    value={catalog?.comentarios ?? ''}
                    disabled
                    className="col-span-3"
                />
            </div>
            <div className="flex justify-end">
                <Button text={'Guardar'} type="submit" className="min-w-28" />
            </div>
        </Form>
    );
};
