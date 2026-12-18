import type { _FormEspecialidadProps } from 'models/administracion/catalogos/especialidades';
import { useDispatch } from 'react-redux';

import { actions } from 'store/slices';
import { schemaEspecialidades, type _SchemaEspecialidades } from './schemaEspecialidades';

import { FormCatalogo } from '../general/FormCatalogo';
import { FormField } from 'components/Form/FormField';
import { Input } from 'components/Input';

export const FormEspecialidad = ({ onClose, catalog }: _FormEspecialidadProps) => {
    const dispatch = useDispatch();

    const handleAdd = (data: _SchemaEspecialidades) => {
        dispatch(actions.administracion.catalogos.especialidadActions.addEspecialidad(data));
    };

    const handleUpdate = (data: _SchemaEspecialidades) => {
        dispatch(
            actions.administracion.catalogos.especialidadActions.updateEspecialidad({
                catalogItemId: catalog!.especialidadId,
                ...data,
            }),
        );
    };

    return (
        <FormCatalogo
            schema={schemaEspecialidades}
            defaultValues={{
                clave: catalog?.clave ?? '',
                descripcion: catalog?.descripcion ?? '',
            }}
            isEditing={!!catalog}
            onAdd={handleAdd}
            onUpdate={handleUpdate}
            onClose={onClose}>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-2 mt-0">
                <div className="col-span-1">
                    <FormField
                        component={Input}
                        name="clave"
                        label="Clave"
                        placeholder="Clave especialidad"
                        required
                    />
                </div>

                <div className="col-span-1 md:col-span-2">
                    <FormField
                        component={Input}
                        name="descripcion"
                        label="Descripción"
                        placeholder="Descripción"
                        required
                    />
                </div>
            </div>
        </FormCatalogo>
    );
};
