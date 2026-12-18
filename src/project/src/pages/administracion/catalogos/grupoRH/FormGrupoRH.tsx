import { useDispatch } from 'react-redux';

import { actions } from 'store/slices';
import { FormField } from 'components/Form/FormField';
import { Input } from 'components/Input';

import { schemaGrupoRH, type _SchemaGrupoRH } from './schemaGrupoRH';
import { FormCatalogo } from '../general/FormCatalogo';

import type { _FormGrupoRHProps } from 'models/administracion/catalogos/grupoRH';

export const FormGrupoRH = ({ onClose, catalog }: _FormGrupoRHProps) => {
    const dispatch = useDispatch();

    const handleAdd = (data: _SchemaGrupoRH) => {
        dispatch(actions.administracion.catalogos.grupoRHActions.addGrupoRH(data));
    };

    const handleUpdate = (data: _SchemaGrupoRH) => {
        dispatch(
            actions.administracion.catalogos.grupoRHActions.updateGrupoRH({
                catalogItemId: catalog!.grupoRhId,
                ...data,
            }),
        );
    };

    return (
        <FormCatalogo
            schema={schemaGrupoRH}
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
                    placeholder="Clave Grupo RH"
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
