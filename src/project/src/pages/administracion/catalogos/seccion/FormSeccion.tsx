import { useDispatch } from 'react-redux';

import { actions } from 'store/slices';

import { FormField } from 'components/Form/FormField';
import { Input } from 'components/Input';

import { FormCatalogo } from '../general/FormCatalogo';
import { schemaSeccion, type _SchemaSeccion } from './schemaSeccion';

import type { _FormSeccionProps } from 'models/administracion/catalogos/seccion';

export const FormSeccion = ({ onClose, catalog }: _FormSeccionProps) => {
    const dispatch = useDispatch();

    const handleAdd = (data: _SchemaSeccion) => {
        dispatch(actions.administracion.catalogos.seccionActions.addSeccion(data));
    };

    const handleUpdate = (data: _SchemaSeccion) => {
        dispatch(
            actions.administracion.catalogos.seccionActions.updateSeccion({
                catalogItemId: catalog!.seccionId,
                ...data,
            }),
        );
    };

    return (
        <FormCatalogo
            schema={schemaSeccion}
            defaultValues={{
                clave: catalog?.clave ?? '',
                descripcion: catalog?.descripcion ?? '',
            }}
            isEditing={!!catalog}
            onAdd={handleAdd}
            onUpdate={handleUpdate}
            onClose={onClose}>
            <div className="grid grid-cols-3 md:grid-cols-3 auto-rows-auto gap-2 mt-0">
                <FormField
                    component={Input}
                    name="clave"
                    label="Clave"
                    placeholder="Clave Sección"
                    required
                />

                <FormField
                    className="col-span-2"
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
