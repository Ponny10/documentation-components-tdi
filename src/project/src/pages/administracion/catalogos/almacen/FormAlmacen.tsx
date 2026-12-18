// FormAlmacen.tsx
import { useDispatch } from 'react-redux';
import { actions } from 'store/slices';
import type { _FormAlmacenProps } from 'models/administracion/catalogos/almacen';
import { schemaAlmacen, type _SchemaAlmacen } from './schemaAlmacen';
import { Input } from 'components/Input';
import { FormField } from 'components/Form/FormField';
import { FormCatalogo } from '../general/FormCatalogo';
import Checkbox from 'components/CheckBox';

export const FormAlmacen = ({ onClose, catalog }: _FormAlmacenProps) => {
    const dispatch = useDispatch();

    const handleAdd = (data: _SchemaAlmacen) => {
        dispatch(actions.administracion.catalogos.almacenActions.addAlmacen(data));
    };

    const handleUpdate = (data: _SchemaAlmacen) => {
        dispatch(
            actions.administracion.catalogos.almacenActions.updateAlmacen({
                catalogItemId: catalog!.almacenId,
                ...data,
            }),
        );
    };

    return (
        <FormCatalogo
            schema={schemaAlmacen}
            defaultValues={{
                clave: catalog?.clave ?? '',
                descripcion: catalog?.descripcion ?? '',
                ubicacion: catalog?.ubicacion ?? '',
                activo: catalog?.activo ?? true,
            }}
            isEditing={!!catalog}
            onAdd={handleAdd}
            onUpdate={handleUpdate}
            onClose={onClose}>
            <div className="grid grid-cols-3 auto-rows-auto gap-2 mt-0">
                <FormField
                    component={Input}
                    name="clave"
                    label="Clave"
                    placeholder="Clave almacen"
                    required
                />
                <FormField
                    component={Input}
                    name="descripcion"
                    label="Descripción"
                    placeholder="Descripción"
                    className="col-span-2"
                    required
                />
                <FormField
                    component={Input}
                    name="ubicacion"
                    label="Ubicación"
                    placeholder="Ubicación"
                    className="col-span-3"
                    required
                />
                <div className="flex gap-6">
                    <FormField component={Checkbox} name="activo" label="Activo" />
                </div>
            </div>
        </FormCatalogo>
    );
};
