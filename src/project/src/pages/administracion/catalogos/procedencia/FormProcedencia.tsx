import { useDispatch } from 'react-redux';

import { actions } from 'store/slices';

import { FormField } from 'components/Form/FormField';
import { Input } from 'components/Input';

import { FormCatalogo } from '../general/FormCatalogo';
import { schemaProcedencia, type _SchemaProcedencia } from './schemaProcedencia';

import type { _FormProcedenciaProps } from 'models/administracion/catalogos/procedencia';

export const FormProcedencia = ({ onClose, catalog }: _FormProcedenciaProps) => {
    const dispatch = useDispatch();

    const handleAdd = (data: _SchemaProcedencia) => {
        dispatch(actions.administracion.catalogos.procedenciaActions.addProcedencia(data));
    };

    const handleUpdate = (data: _SchemaProcedencia) => {
        dispatch(
            actions.administracion.catalogos.procedenciaActions.updateProcedencia({
                catalogItemId: catalog!.procedenciaId,
                ...data,
            }),
        );
    };

    return (
        <FormCatalogo
            schema={schemaProcedencia}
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
                    placeholder="Clave procedencia"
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
