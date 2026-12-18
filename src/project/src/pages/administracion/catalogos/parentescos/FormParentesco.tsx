import { useDispatch } from 'react-redux';

import { actions } from 'store/slices';

import { FormField } from 'components/Form/FormField';
import { Input } from 'components/Input';

import { FormCatalogo } from '../general/FormCatalogo';
import { schemaParentesco, type _SchemaParentesco } from './schemaParentesco';

import type { _FormParentescoProps } from 'models/administracion/catalogos/parentesco';

export const FormParentesco = ({ onClose, catalog }: _FormParentescoProps) => {
    const dispatch = useDispatch();

    const handleAdd = (data: _SchemaParentesco) => {
        dispatch(actions.administracion.catalogos.parentescoActions.addParentesco(data));
    };

    const handleUpdate = (data: _SchemaParentesco) => {
        dispatch(
            actions.administracion.catalogos.parentescoActions.updateParentesco({
                catalogItemId: catalog!.parentescoId,
                ...data,
            }),
        );
    };

    return (
        <FormCatalogo
            schema={schemaParentesco}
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
                    placeholder="Clave parentesco"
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
