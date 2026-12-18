import { useDispatch } from 'react-redux';

import { actions } from 'store/slices';
import { FormField } from 'components/Form/FormField';
import { Input } from 'components/Input';

import { schemaIndicacion, type _SchemaIndicacion } from './schemaIndicacion';
import { FormCatalogo } from '../general/FormCatalogo';

import type { _FormIndicacionProps } from 'models/administracion/catalogos/indicaciones';

export const FormIndicacion = ({ onClose, catalog }: _FormIndicacionProps) => {
    const dispatch = useDispatch();

    const handleAdd = (data: _SchemaIndicacion) => {
        dispatch(actions.administracion.catalogos.indicacionActions.addIndicacion(data));
    };

    const handleUpdate = (data: _SchemaIndicacion) => {
        dispatch(
            actions.administracion.catalogos.indicacionActions.updateIndicacion({
                catalogItemId: catalog!.indicacionId,
                ...data,
            }),
        );
    };

    return (
        <FormCatalogo
            schema={schemaIndicacion}
            defaultValues={{
                descripcion: catalog?.descripcion ?? '',
            }}
            isEditing={!!catalog}
            onAdd={handleAdd}
            onUpdate={handleUpdate}
            onClose={onClose}>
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
