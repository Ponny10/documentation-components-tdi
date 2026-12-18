import { useDispatch } from 'react-redux';

import { actions } from 'store/slices';
import { FormField } from 'components/Form/FormField';
import { Input } from 'components/Input';

import { FormCatalogo } from '../general/FormCatalogo';
import { schemaLugarAtencion, type _SchemaLugarAtencion } from './schemaLugarAtencion';

import type { _FormLugarAtencionProps } from 'models/administracion/catalogos/lugarAtencion';

export const FormLugarAtencion = ({ onClose, catalog }: _FormLugarAtencionProps) => {
    const dispatch = useDispatch();

    const handleAdd = (data: _SchemaLugarAtencion) => {
        dispatch(actions.administracion.catalogos.lugarAtencionActions.addLugarAtencion(data));
    };

    const handleUpdate = (data: _SchemaLugarAtencion) => {
        dispatch(
            actions.administracion.catalogos.lugarAtencionActions.updateLugarAtencion({
                catalogItemId: catalog!.lugarAtencionId,
                ...data,
            }),
        );
    };

    return (
        <FormCatalogo
            schema={schemaLugarAtencion}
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
                        placeholder="Clave devolución"
                        required
                    />
                </div>

                <div className="md:col-span-2 col-span-1">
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
