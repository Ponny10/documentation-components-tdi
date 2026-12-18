import { useDispatch } from 'react-redux';

import { actions } from 'store/slices';

import { FormField } from 'components/Form/FormField';
import { Input } from 'components/Input';

import { FormCatalogo } from '../general/FormCatalogo';
import { schemaOcupacion, type _SchemaOcupacion } from './schemaOcupacion';

import type { _FormOcupacionProps } from 'models/administracion/catalogos/ocupaciones';

export const FormOcupacion = ({ onClose, catalog }: _FormOcupacionProps) => {
    const dispatch = useDispatch();

    const handleAdd = (data: _SchemaOcupacion) => {
        dispatch(actions.administracion.catalogos.ocupacionActions.addOcupacion(data));
    };

    const handleUpdate = (data: _SchemaOcupacion) => {
        dispatch(
            actions.administracion.catalogos.ocupacionActions.updateOcupacion({
                catalogItemId: catalog!.ocupacionId,
                ...data,
            }),
        );
    };

    return (
        <FormCatalogo
            schema={schemaOcupacion}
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
