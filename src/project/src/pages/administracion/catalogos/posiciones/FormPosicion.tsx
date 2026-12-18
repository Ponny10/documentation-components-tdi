import { useDispatch } from 'react-redux';

import { actions } from 'store/slices';
import { FormField } from 'components/Form/FormField';
import { Input } from 'components/Input';
import { FormCatalogo } from '../general/FormCatalogo';
import { schemaPosicion, type _SchemaPosicion } from './schemaPosicion';
import type { _FormPosicionProps } from 'models/administracion/catalogos/posiciones';

export const FormPosicion = ({ onClose, catalog }: _FormPosicionProps) => {
    const dispatch = useDispatch();

    const handleAdd = (data: _SchemaPosicion) => {
        dispatch(actions.administracion.catalogos.posicionesActions.addPosicion(data));
    };

    const handleUpdate = (data: _SchemaPosicion) => {
        dispatch(
            actions.administracion.catalogos.posicionesActions.updatePosicion({
                catalogItemId: catalog!.rackPosicionId,
                ...data,
            }),
        );
    };

    return (
        <FormCatalogo
            schema={schemaPosicion}
            defaultValues={{
                clave: catalog?.clave ?? '',
                descripcion: catalog?.descripcion ?? '',
            }}
            isEditing={!!catalog}
            onAdd={handleAdd}
            onUpdate={handleUpdate}
            onClose={onClose}>
            <div className="grid grid-cols-5 gap-2">
                <FormField
                    component={Input}
                    name="clave"
                    label="Clave"
                    placeholder="Clave posición"
                    required
                />
                <FormField
                    component={Input}
                    name="descripcion"
                    label="Descripción"
                    placeholder="Descripción"
                    className="col-span-4"
                />
            </div>
        </FormCatalogo>
    );
};
