import { useDispatch } from 'react-redux';

import { actions } from 'store/slices';

import { FormField } from 'components/Form/FormField';
import { Input } from 'components/Input';

import { FormCatalogo } from '../general/FormCatalogo';

import { schemaDedo, type _SchemaDedo } from './schemaDedo';

import type { _FormDedoProps } from 'models/administracion/catalogos/dedos';

export const FormDedo = ({ onClose, catalog }: _FormDedoProps) => {
    const dispatch = useDispatch();

    const handleAdd = (data: _SchemaDedo) => {
        dispatch(actions.administracion.catalogos.dedoActions.addDedo(data));
    };

    const handleUpdate = (data: _SchemaDedo) => {
        dispatch(
            actions.administracion.catalogos.dedoActions.updateDedo({
                catalogItemId: catalog!.dedoId,
                ...data,
            }),
        );
    };

    return (
        <FormCatalogo
            schema={schemaDedo}
            defaultValues={{
                descripcion: catalog?.descripcion ?? '',
            }}
            isEditing={!!catalog}
            onAdd={handleAdd}
            onUpdate={handleUpdate}
            onClose={onClose}>
            <div className="grid grid-cols-1 md:grid-cols-1 auto-rows-auto gap-2 mt-0">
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
