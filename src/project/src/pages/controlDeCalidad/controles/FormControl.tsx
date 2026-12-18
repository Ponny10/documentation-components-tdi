import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { useDispatch } from 'react-redux';

import { actions } from 'store/slices';
import { FormField } from 'components/Form/FormField';
import Button from 'components/Button';
import Form from 'components/Form';
import { Input } from 'components/Input';
import type { _FormControlProps } from 'models/administracion/catalogos/control';
import { schemaControl, type _SchemaControl } from './schemaControl';

export const FormControl = ({ onClose, catalog }: _FormControlProps) => {
    const dispatch = useDispatch();

    const methods = useForm({
        resolver: zodResolver(schemaControl),
        defaultValues: {
            descripcion: catalog?.descripcion ?? '',
            lote: catalog?.lote ?? '',
            marca: catalog?.marca ?? '',
            fechaCaducidad: catalog?.fechaCaducidad
                ? String(catalog.fechaCaducidad).split('T')[0]
                : '',
        },
    });

    const onSubmit = (data: _SchemaControl) => {
        if (catalog) {
            dispatch(
                actions.administracion.catalogos.controlActions.updateControl({
                    catalogItemId: catalog.controlId,
                    ...data,
                }),
            );
        } else {
            dispatch(actions.administracion.catalogos.controlActions.addControl(data));
        }

        onClose();
    };

    return (
        <Form methods={methods} onSubmit={(data: _SchemaControl) => onSubmit(data)}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <FormField
                    component={Input}
                    name="descripcion"
                    label="Descripcion"
                    placeholder="Descripcion del control"
                />
                <FormField
                    component={Input}
                    name="marca"
                    label="Marca"
                    placeholder="Marca"
                />
                <FormField
                    component={Input}
                    name="lote"
                    label="Lote"
                    placeholder="Lote"
                />
                <FormField
                    component={Input}
                    name="fechaCaducidad"
                    label="Caducidad"
                    type="date"
                />
            </div>
            <div className="flex justify-end mt-3">
                <Button text="Guardar" type="submit" className="min-w-28" />
            </div>
        </Form>
    );
};
