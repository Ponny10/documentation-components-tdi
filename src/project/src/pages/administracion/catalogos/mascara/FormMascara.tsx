import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { useDispatch } from 'react-redux';

import { actions } from 'store/slices';
import { FormField } from 'components/Form/FormField';
import Button from 'components/Button';
import Form from 'components/Form';
import { Input } from 'components/Input';
import type { _FormMascaraProps } from 'models/administracion/catalogos/mascara';
import { schemaMascara, type _SchemaMascara } from './schemaMascara';

export const FormMascara = ({ catalog, onClose }: _FormMascaraProps) => {
    const dispatch = useDispatch();

    const methods = useForm({
        resolver: zodResolver(schemaMascara),
        defaultValues: {
            clave: catalog?.clave ?? '',
            descripcion: catalog?.descripcion ?? '',
            longitud: catalog?.longitud ?? 1,
        },
    });

    const onSubmit = (data: _SchemaMascara) => {
        if (catalog) {
            dispatch(
                actions.administracion.catalogos.mascaraActions.updateMascara({
                    catalogItemId: catalog.mascaraId,
                    ...data,
                }),
            );
        } else {
            dispatch(actions.administracion.catalogos.mascaraActions.addMascara(data));
        }
        onClose();
    };

    return (
        <Form methods={methods} onSubmit={(data: _SchemaMascara) => onSubmit(data)}>
            <div className="grid grid-cols-6 auto-rows-auto gap-2 mt-0">
                <FormField
                    className="col-span-2"
                    component={Input}
                    label="Clave"
                    name="clave"
                    placeholder="Clave de la máscara"
                    required
                />
                <FormField
                    className="col-span-3"
                    component={Input}
                    label="Descripción"
                    name="descripcion"
                    placeholder="Descripción"
                    required
                />
                <FormField
                    className="col-span-1"
                    component={Input}
                    label="Longitud"
                    name="longitud"
                    placeholder="Longitud"
                    type="number"
                />
            </div>
            <div className="flex justify-end">
                <Button className="min-w-28" text="Guardar" type="submit" />
            </div>
        </Form>
    );
};
