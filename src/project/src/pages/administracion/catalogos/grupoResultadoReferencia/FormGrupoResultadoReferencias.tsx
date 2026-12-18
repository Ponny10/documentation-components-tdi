import { useDispatch } from 'react-redux';

import { actions } from 'store/slices';
import { FormField } from 'components/Form/FormField';
import { Input } from 'components/Input';

import {
    schemaGrupoResultadoReferencias,
    type _SchemaGrupoResultadoReferencias,
} from './schemaGrupoResultadoReferencias';
import { FormCatalogo } from '../general/FormCatalogo';

import type { _FormGrupoResultadoReferenciaProps } from 'models/administracion/catalogos/grupoResultadoReferencias';

export const FormGrupoResultadoReferencias = ({
    onClose,
    catalog,
}: _FormGrupoResultadoReferenciaProps) => {
    const dispatch = useDispatch();

    const handleAdd = (data: _SchemaGrupoResultadoReferencias) => {
        dispatch(
            actions.administracion.catalogos.grupoResultadoReferenciasActions.addGrupoResultadoReferencias(
                data,
            ),
        );
    };

    const handleUpdate = (data: _SchemaGrupoResultadoReferencias) => {
        dispatch(
            actions.administracion.catalogos.grupoResultadoReferenciasActions.updateGrupoResultadoReferencias(
                {
                    catalogItemId: catalog!.grupoResultadoReferenciasId,
                    ...data,
                },
            ),
        );
    };

    return (
        <FormCatalogo
            schema={schemaGrupoResultadoReferencias}
            defaultValues={{
                descripcion: catalog?.descripcion ?? '',
            }}
            isEditing={!!catalog}
            onAdd={handleAdd}
            onUpdate={handleUpdate}
            onClose={onClose}>
            <div className="grid grid-cols-1 gap-2 mt-0">
                <div className="col-span-1">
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
