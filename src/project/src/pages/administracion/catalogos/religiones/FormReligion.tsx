import { useDispatch } from 'react-redux';

import { actions } from 'store/slices';

import { FormField } from 'components/Form/FormField';
import { Input } from 'components/Input';

import { FormCatalogo } from '../general/FormCatalogo';
import { schemaReligion, type _SchemaReligion } from './schemaReligiones';

import type { _FormReligionProps } from 'models/administracion/catalogos/religiones';

export const FormReligion = ({ onClose, catalog }: _FormReligionProps) => {
    const dispatch = useDispatch();

    const handleAdd = (data: _SchemaReligion) => {
        dispatch(actions.administracion.catalogos.religionActions.addReligion(data));
    };

    const handleUpdate = (data: _SchemaReligion) => {
        dispatch(
            actions.administracion.catalogos.religionActions.updateReligion({
                catalogItemId: catalog!.religionId,
                ...data,
            }),
        );
    };

    return (
        <FormCatalogo
            schema={schemaReligion}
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
                    placeholder="Clave religión"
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
