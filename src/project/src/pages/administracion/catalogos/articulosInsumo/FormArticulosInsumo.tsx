import { useDispatch } from 'react-redux';

import { actions } from 'store/slices';
import { FormField } from 'components/Form/FormField';
import { Input } from 'components/Input';
import Checkbox from 'components/CheckBox';

import { schemaArticulosInsumo, type _SchemaArticulosInsumo } from './schemaArticulosInsumo';

import { FormCatalogo } from '../general/FormCatalogo';

import type { _FormArticulosInsumoProps } from 'models/administracion/catalogos/articulosInsumo';

const emptyToNull = (value?: string | null) => value?.trim() || null;

export const FormArticulosInsumo = ({ onClose, catalog }: _FormArticulosInsumoProps) => {
    const dispatch = useDispatch();

    const handleAdd = (data: _SchemaArticulosInsumo) => {
        const payload = {
            ...data,
            marca: emptyToNull(data.marca),
            presentacion: emptyToNull(data.presentacion),
            unidad: emptyToNull(data.unidad),
        };

        dispatch(
            actions.administracion.catalogos.articulosInsumoActions.addArticulosInsumo(payload),
        );
    };

    const handleUpdate = (data: _SchemaArticulosInsumo) => {
        const payload = {
            ...data,
            marca: emptyToNull(data.marca),
            presentacion: emptyToNull(data.presentacion),
            unidad: emptyToNull(data.unidad),
        };

        dispatch(
            actions.administracion.catalogos.articulosInsumoActions.updateArticulosInsumo({
                catalogItemId: catalog!.articuloId,
                ...payload,
            }),
        );
    };

    return (
        <FormCatalogo
            schema={schemaArticulosInsumo}
            defaultValues={{
                clave: catalog?.clave ?? '',
                descripcion: catalog?.descripcion ?? '',
                marca: catalog?.marca ?? '',
                presentacion: catalog?.presentacion ?? '',
                costo: catalog?.costo ?? 0,
                activo: catalog?.activo ?? true,
                usarCaducidad: catalog?.usarCaducidad ?? true,
                rendimiento: catalog?.rendimiento ?? null,
                unidad: catalog?.unidad ?? '',
                minimoExistencia: catalog?.minimoExistencia ?? null,
                minimoCaducidad: catalog?.minimoCaducidad ?? null,
                cantidad: catalog?.cantidad ?? null,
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

                <FormField component={Input} name="marca" label="Marca" placeholder="Marca" />

                <FormField
                    component={Input}
                    name="presentacion"
                    label="Presentacion"
                    placeholder="Presentacion"
                />

                <FormField component={Input} name="unidad" label="Unidad" placeholder="Unidad" />

                <FormField component={Input} name="costo" label="Costo" type="number" />

                <FormField component={Input} name="rendimiento" label="Rendimiento" type="number" />

                <FormField component={Input} name="cantidad" label="Cantidad" type="number" />

                <FormField
                    component={Input}
                    name="minimoExistencia"
                    label="Minimo existencia"
                    type="number"
                />

                <FormField
                    component={Input}
                    name="minimoCaducidad"
                    label="Minimo caducidad"
                    type="number"
                />

                <div className="col-span-3 flex gap-6">
                    <FormField component={Checkbox} name="activo" label="Activo" />
                    <FormField component={Checkbox} name="usarCaducidad" label="Usar caducidad" />
                </div>
            </div>
        </FormCatalogo>
    );
};
