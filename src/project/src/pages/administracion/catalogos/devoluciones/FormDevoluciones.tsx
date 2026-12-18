// FormDevolucion.tsx
import { useDispatch } from 'react-redux';
import { actions } from 'store/slices';
import { FormField } from 'components/Form/FormField';
import { schemaDevoluciones, type _SchemaDevoluciones } from './schemaDevoluciones';
import { Input } from 'components/Input';
import type { _FormDevolucionesProps } from 'models/administracion/catalogos/devoluciones';
import { FormCatalogo } from '../general/FormCatalogo';

export const FormDevolucion = ({ onClose, catalog }: _FormDevolucionesProps) => {
    const dispatch = useDispatch();

    const handleAdd = (data: _SchemaDevoluciones) => {
        dispatch(actions.administracion.catalogos.devolucionesActions.addDevolucion(data));
    };

    const handleUpdate = (data: _SchemaDevoluciones) => {
        dispatch(
            actions.administracion.catalogos.devolucionesActions.updateDevolucion({
                catalogItemId: catalog!.devolucionId,
                ...data,
            }),
        );
    };

    return (
        <FormCatalogo
            schema={schemaDevoluciones}
            defaultValues={{
                clave: catalog?.clave ?? '',
                descripcion: catalog?.descripcion ?? '',
            }}
            isEditing={!!catalog}
            onAdd={handleAdd}
            onUpdate={handleUpdate}
            onClose={onClose}
            submitLabel="Guardar">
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
