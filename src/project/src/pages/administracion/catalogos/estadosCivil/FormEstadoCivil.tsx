import { useDispatch } from 'react-redux';

import { actions } from 'store/slices';
import { FormField } from 'components/Form/FormField';
import { Input } from 'components/Input';

import { schemaEstadoCivil, type _SchemaEstadoCivil } from './schemaEstadoCivil';
import { FormCatalogo } from '../general/FormCatalogo';

import type { _FormEstadoCivilProps } from 'models/administracion/catalogos/estadosCivil';

export const FormEstadoCivil = ({ onClose, catalog }: _FormEstadoCivilProps) => {
    const dispatch = useDispatch();

    const handleAdd = (data: _SchemaEstadoCivil) => {
        dispatch(actions.administracion.catalogos.estadosCivilActions.addEstadoCivil(data));
    };

    const handleUpdate = (data: _SchemaEstadoCivil) => {
        dispatch(
            actions.administracion.catalogos.estadosCivilActions.updateEstadoCivil({
                catalogItemId: catalog!.estadoCivilId,
                ...data,
            }),
        );
    };

    return (
        <FormCatalogo
            schema={schemaEstadoCivil}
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
                        placeholder="Clave estado civil"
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
