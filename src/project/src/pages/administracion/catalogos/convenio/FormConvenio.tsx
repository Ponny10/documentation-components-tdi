import { useDispatch } from 'react-redux';

import { actions } from 'store/slices';

import { FormField } from 'components/Form/FormField';
import { Input } from 'components/Input';

import { FormCatalogo } from '../general/FormCatalogo';

import { schemaConvenio, type _SchemaConvenio } from './schemaConvenio';

import type { _FormConvenioProps } from 'models/administracion/catalogos/convenio';

export const FormConvenio = ({ onClose, catalog }: _FormConvenioProps) => {
    const dispatch = useDispatch();

    const handleAdd = (data: _SchemaConvenio) => {
        dispatch(actions.administracion.catalogos.convenioActions.addConvenio(data));
    };

    const handleUpdate = (data: _SchemaConvenio) => {
        dispatch(
            actions.administracion.catalogos.convenioActions.updateConvenio({
                catalogItemId: catalog!.convenioId,
                ...data,
            }),
        );
    };

    return (
        <FormCatalogo
            schema={schemaConvenio}
            defaultValues={{
                clave: catalog?.clave ?? '',
                descripcion: catalog?.descripcion ?? '',
            }}
            isEditing={!!catalog}
            onAdd={handleAdd}
            onUpdate={handleUpdate}
            onClose={onClose}>
            <div className="grid grid-cols-1 md:grid-cols-3 auto-rows-auto gap-2 mt-0">
                <div className="col-span-1">
                    <FormField
                        component={Input}
                        name="clave"
                        label="Clave"
                        placeholder="Clave convenio"
                    />
                </div>

                <div className="md:col-span-2 col-span-1">
                    <FormField
                        component={Input}
                        name="descripcion"
                        label="Descripción"
                        placeholder="Descripción"
                    />
                </div>
            </div>
        </FormCatalogo>
    );
};
