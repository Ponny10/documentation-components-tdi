import { useDispatch } from 'react-redux';

import { actions } from 'store/slices';
import { FormField } from 'components/Form/FormField';
import { Input } from 'components/Input';

import { schemaEscolaridades, type _SchemaEscolaridades } from './schemaEscolaridades';
import { FormCatalogo } from '../general/FormCatalogo';

import type { _FormEscolaridadProps } from 'models/administracion/catalogos/escolaridades';

export const FormEscolaridad = ({ onClose, catalog }: _FormEscolaridadProps) => {
    const dispatch = useDispatch();

    const handleAdd = (data: _SchemaEscolaridades) => {
        dispatch(actions.administracion.catalogos.escolaridadActions.addEscolaridad(data));
    };

    const handleUpdate = (data: _SchemaEscolaridades) => {
        dispatch(
            actions.administracion.catalogos.escolaridadActions.updateEscolaridad({
                catalogItemId: catalog!.escolaridadId,
                ...data,
            }),
        );
    };

    return (
        <FormCatalogo
            schema={schemaEscolaridades}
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
