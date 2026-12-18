import { useDispatch } from 'react-redux';

import { actions } from 'store/slices';
import { FormField } from 'components/Form/FormField';
import { Input } from 'components/Input';

import { schemaGrupoSanguineo, type _SchemaGrupoSanguineo } from './schemaGrupoSanguineo';
import { FormCatalogo } from '../general/FormCatalogo';

import type { _FormGrupoSanguineoProps } from 'models/administracion/catalogos/grupoSanguineo';

export const FormGrupoSanguineo = ({ onClose, catalog }: _FormGrupoSanguineoProps) => {
    const dispatch = useDispatch();

    const handleAdd = (data: _SchemaGrupoSanguineo) => {
        dispatch(actions.administracion.catalogos.grupoSanguineoActions.addGrupoSanguineo(data));
    };

    const handleUpdate = (data: _SchemaGrupoSanguineo) => {
        dispatch(
            actions.administracion.catalogos.grupoSanguineoActions.updateGrupoSanguineo({
                catalogItemId: catalog!.grupoSanguineoId,
                ...data,
            }),
        );
    };

    return (
        <FormCatalogo
            schema={schemaGrupoSanguineo}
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
                    placeholder="Clave grupo sanguíneo"
                    className="col-span-1"
                    required
                />

                <FormField
                    component={Input}
                    name="descripcion"
                    label="Descripción"
                    placeholder="Descripción"
                    className="col-span-4"
                    required
                />
            </div>
        </FormCatalogo>
    );
};
