import { useDispatch } from 'react-redux';

import { actions } from 'store/slices';

import { FormField } from 'components/Form/FormField';
import { Input } from 'components/Input';

import { FormCatalogo } from '../general/FormCatalogo';
import { schemaUnidadMedida, type _SchemaUnidadMedida } from './schemaUnidadMedida';

import type { _FormUnidadMedidaProps } from 'models/administracion/catalogos/unidadMedida';

export const FormUnidadMedida = ({ onClose, catalog }: _FormUnidadMedidaProps) => {
    const dispatch = useDispatch();

    const handleAdd = (data: _SchemaUnidadMedida) => {
        dispatch(actions.administracion.catalogos.unidadMedidaActions.addUnidadMedida(data));
    };

    const handleUpdate = (data: _SchemaUnidadMedida) => {
        dispatch(
            actions.administracion.catalogos.unidadMedidaActions.updateUnidadMedida({
                catalogItemId: catalog!.unidadMedidaId,
                ...data,
            }),
        );
    };

    return (
        <FormCatalogo
            schema={schemaUnidadMedida}
            defaultValues={{
                simbolo: catalog?.simbolo ?? '',
                descripcion: catalog?.descripcion ?? '',
            }}
            isEditing={!!catalog}
            onAdd={handleAdd}
            onUpdate={handleUpdate}
            onClose={onClose}>
            <div className="grid grid-cols-1 md:grid-cols-3 auto-rows-auto gap-2 mt-0">
                <FormField
                    component={Input}
                    name="simbolo"
                    label="Simbolo"
                    placeholder="Unidad de medida"
                    required
                />

                <FormField
                    component={Input}
                    name="descripcion"
                    label="Descripción"
                    placeholder="Descripción"
                    required
                />

                <FormField
                    component={Input}
                    name="clave"
                    label="Clave"
                    placeholder="Clave"
                    required
                />
            </div>
        </FormCatalogo>
    );
};
