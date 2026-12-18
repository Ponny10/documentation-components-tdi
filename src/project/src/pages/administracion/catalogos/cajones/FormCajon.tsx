import { useDispatch } from 'react-redux';

import { actions } from 'store/slices';
import { FormField } from 'components/Form/FormField';
import { Input } from 'components/Input';
import { FormCatalogo } from '../general/FormCatalogo';
import { schemaCajon, type _SchemaCajon } from './schemaCajon';
import type { _FormCajonProps } from 'models/administracion/catalogos/cajones';

export const FormCajon = ({ onClose, catalog }: _FormCajonProps) => {
    const dispatch = useDispatch();

    const handleAdd = (data: _SchemaCajon) => {
        dispatch(actions.administracion.catalogos.cajonesActions.addCajon(data));
    };

    const handleUpdate = (data: _SchemaCajon) => {
        dispatch(
            actions.administracion.catalogos.cajonesActions.updateCajon({
                catalogItemId: catalog!.tanqueCajonId,
                ...data,
            }),
        );
    };

    return (
        <FormCatalogo
            schema={schemaCajon}
            defaultValues={{
                clave: catalog?.clave ?? '',
                descripcion: catalog?.descripcion ?? '',
            }}
            isEditing={!!catalog}
            onAdd={handleAdd}
            onUpdate={handleUpdate}
            onClose={onClose}>
            <div className="grid grid-cols-5 auto-rows-auto gap-2 mt-0">
                <FormField
                    component={Input}
                    name="clave"
                    label="Clave"
                    placeholder="Clave cajón"
                    className="col-span-1"
                    required
                />
                <FormField
                    component={Input}
                    name="descripcion"
                    label="Descripción"
                    placeholder="Descripción"
                    className="col-span-4"
                />
            </div>
        </FormCatalogo>
    );
};
