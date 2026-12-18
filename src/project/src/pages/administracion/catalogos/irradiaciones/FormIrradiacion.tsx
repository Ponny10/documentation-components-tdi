import { useDispatch } from 'react-redux';

import { FormField } from 'components/Form/FormField';
import { Input } from 'components/Input';
import type { _FormIrradiacionProps } from 'models/administracion/catalogos/irradiaciones';
import { actions } from 'store/slices';
import { FormCatalogo } from '../general/FormCatalogo';
import { schemaIrradiacion, type _SchemaIrradiacion } from './schemaIrradiacion';

export const FormIrradiacion = ({ onClose, catalog }: _FormIrradiacionProps) => {
    const dispatch = useDispatch();

    const handleAdd = (data: _SchemaIrradiacion) => {
        dispatch(actions.administracion.catalogos.irradiacionesActions.addIrradiacion(data));
    };

    const handleUpdate = (data: _SchemaIrradiacion) => {
        dispatch(
            actions.administracion.catalogos.irradiacionesActions.updateIrradiacion({
                catalogItemId: catalog!.irradiacionId,
                ...data,
            }),
        );
    };

    return (
        <FormCatalogo
            schema={schemaIrradiacion}
            defaultValues={{
                clave: catalog?.clave ?? '',
                descripcion: catalog?.descripcion ?? '',
                numeroDias: catalog?.numeroDias ?? undefined,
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
                    placeholder="Clave irradiación"
                    required
                />
                <FormField
                    component={Input}
                    name="descripcion"
                    label="Descripción"
                    placeholder="Descripción"
                    className="col-span-3"
                    required
                />
                <FormField
                    component={Input}
                    name="numeroDias"
                    label="Número de días"
                    placeholder="Número de días"
                    type="number"
                    required
                />
            </div>
        </FormCatalogo>
    );
};
