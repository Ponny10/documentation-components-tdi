import { useDispatch } from 'react-redux';

import { actions } from 'store/slices';
import { FormField } from 'components/Form/FormField';
import { Input } from 'components/Input';

import { schemaEncuesta, type _SchemaEncuesta } from './schemaEncuesta';
import { FormCatalogo } from '../general/FormCatalogo';

import type { _FormEncuestaProps } from 'models/administracion/catalogos/encuesta';

export const FormEncuesta = ({ onClose, catalog }: _FormEncuestaProps) => {
    const dispatch = useDispatch();

    const handleAdd = (data: _SchemaEncuesta) => {
        dispatch(actions.administracion.catalogos.encuestaActions.addEncuesta(data));
    };

    const handleUpdate = (data: _SchemaEncuesta) => {
        dispatch(
            actions.administracion.catalogos.encuestaActions.updateEncuesta({
                catalogItemId: catalog!.encuestaId,
                ...data,
            }),
        );
    };

    return (
        <FormCatalogo
            schema={schemaEncuesta}
            defaultValues={{
                descripcion: catalog?.descripcion ?? '',
                nombre: catalog?.nombre ?? '',
            }}
            isEditing={!!catalog}
            onAdd={handleAdd}
            onUpdate={handleUpdate}
            onClose={onClose}>
            <div className="grid grid-cols-1 md:grid-cols-3 auto-rows-auto gap-2 mt-0">
                <FormField
                    component={Input}
                    name="nombre"
                    label="Nombre"
                    placeholder="Nombre"
                    required
                />
            </div>

            <div className="grid grid-cols-1 auto-rows-auto gap-2 mt-0">
                <FormField
                    component={Input}
                    name="descripcion"
                    label="Descripción"
                    placeholder="Descripción"
                    required
                />
            </div>
        </FormCatalogo>
    );
};
