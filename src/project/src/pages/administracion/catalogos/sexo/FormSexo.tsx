import { useDispatch } from 'react-redux';

import { actions } from 'store/slices';

import { FormField } from 'components/Form/FormField';
import { Input } from 'components/Input';

import { FormCatalogo } from '../general/FormCatalogo';
import { schemaSexo, type _SchemaSexo } from './schemaSexo';

import type { _FormSexoProps } from 'models/administracion/catalogos/sexo';

export const FormSexo = ({ onClose, catalog }: _FormSexoProps) => {
    const dispatch = useDispatch();

    const handleAdd = (data: _SchemaSexo) => {
        dispatch(actions.administracion.catalogos.sexoActions.addSexo(data));
    };

    const handleUpdate = (data: _SchemaSexo) => {
        dispatch(
            actions.administracion.catalogos.sexoActions.updateSexo({
                catalogItemId: catalog!.sexoId,
                ...data,
            }),
        );
    };

    return (
        <FormCatalogo
            schema={schemaSexo}
            defaultValues={{
                clave: catalog?.clave ?? '',
                descripcion: catalog?.descripcion ?? '',
            }}
            isEditing={!!catalog}
            onAdd={handleAdd}
            onUpdate={handleUpdate}
            onClose={onClose}>
            <div className="grid grid-cols-1 md:grid-cols-3 auto-rows-auto gap-2 mt-0">
                <FormField
                    component={Input}
                    name="clave"
                    label="Clave"
                    placeholder="Clave sexo"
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
