import { useDispatch } from 'react-redux';

import { actions } from 'store/slices';

import Checkbox from 'components/CheckBox';
import { FormField } from 'components/Form/FormField';
import { Input } from 'components/Input';

import { FormCatalogo } from '../general/FormCatalogo';
import { schemaTipoMovimiento, type _SchemaTipoMovimiento } from './schemaTipoMovimiento';

import type { _FormTipoMovimientoProps } from 'models/administracion/catalogos/tipoMovimiento';

export const FormTipoMovimiento = ({ onClose, catalog }: _FormTipoMovimientoProps) => {
    const dispatch = useDispatch();

    const handleAdd = (data: _SchemaTipoMovimiento) => {
        dispatch(actions.administracion.catalogos.tipoMovimientoActions.addTipoMovimiento(data));
    };

    const handleUpdate = (data: _SchemaTipoMovimiento) => {
        dispatch(
            actions.administracion.catalogos.tipoMovimientoActions.updateTipoMovimiento({
                catalogItemId: catalog!.tipoMovimientoId,
                ...data,
            }),
        );
    };

    return (
        <FormCatalogo
            schema={schemaTipoMovimiento}
            defaultValues={{
                clave: catalog?.clave ?? '',
                descripcion: catalog?.descripcion ?? '',
                entrada: catalog?.entrada ?? true,
                activo: catalog?.activo ?? true,
            }}
            isEditing={!!catalog}
            onAdd={handleAdd}
            onUpdate={handleUpdate}
            onClose={onClose}>
            <div className="grid grid-cols-3 auto-rows-auto gap-2 mt-0">
                <FormField component={Input} name="clave" label="Clave" placeholder="Clave" />

                <FormField
                    component={Input}
                    name="descripcion"
                    label="Descripcion"
                    placeholder="Descripcion"
                    className="col-span-2"
                />

                <div className="col-span-3 flex gap-6">
                    <FormField component={Checkbox} name="entrada" label="Entrada" />

                    <FormField component={Checkbox} name="activo" label="Activo" />
                </div>
            </div>
        </FormCatalogo>
    );
};
