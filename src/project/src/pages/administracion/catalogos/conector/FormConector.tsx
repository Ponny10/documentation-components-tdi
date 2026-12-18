import { useEffect } from 'react';
import { useDispatch } from 'react-redux';
import { useFormContext } from 'react-hook-form';

import { actions } from 'store/slices';

import Checkbox from 'components/CheckBox';
import { FormField } from 'components/Form/FormField';
import { Input } from 'components/Input';

import { FormCatalogo } from '../general/FormCatalogo';

import { schemaConector, type _SchemaConector } from './schemaConector';
import type { _FormConectorProps } from 'models/administracion/catalogos/conector';

export const FormConcetor = ({ onClose, catalog }: _FormConectorProps) => {
    const dispatch = useDispatch();

    const handleAdd = (data: _SchemaConector) => {
        dispatch(actions.administracion.catalogos.conectorActions.addConector(data));
    };

    const handleUpdate = (data: _SchemaConector) => {
        dispatch(
            actions.administracion.catalogos.conectorActions.updateConector({
                catalogItemId: catalog!.conectorID,
                ...data,
            }),
        );
    };

    return (
        <FormCatalogo
            schema={schemaConector}
            defaultValues={{
                clave: catalog?.clave ?? '',
                direccion: catalog?.direccion ?? '',
                servicio: catalog?.servicio ?? '',
                puerto: catalog?.puerto ?? undefined,
                credenciales: catalog?.credenciales ?? false,
                usuario: catalog?.usuario ?? undefined,
                contraseña: catalog?.contraseña ?? undefined,
            }}
            isEditing={!!catalog}
            onAdd={handleAdd}
            onUpdate={handleUpdate}
            onClose={onClose}>
            <div className="grid grid-cols-1 md:grid-cols-3 auto-rows-auto gap-2 mt-0">
                <FormField
                    component={Input}
                    name="clave"
                    label="Clave"
                    placeholder="Clave conector"
                    required
                />

                <FormField
                    component={Input}
                    name="direccion"
                    label="Dirección"
                    placeholder="Dirección"
                    required
                />

                <FormField
                    component={Input}
                    name="servicio"
                    label="Servicio"
                    placeholder="Servicio"
                    required
                />

                <CredencialesFields />
            </div>
        </FormCatalogo>
    );
};

const CredencialesFields = () => {
    const methods = useFormContext<_SchemaConector>();

    const credenciales = methods.watch('credenciales');

    useEffect(() => {
        if (!credenciales) {
            methods.setValue('usuario', undefined);
            methods.setValue('contraseña', undefined);
            methods.clearErrors(['usuario', 'contraseña']);
        }
    }, [credenciales, methods]);

    return (
        <>
            <div className="flex gap-2">
                <FormField
                    component={Input}
                    name="puerto"
                    label="Puerto"
                    placeholder="0000"
                    type="number"
                />

                <FormField component={Checkbox} name="credenciales" label="Credenciales" />
            </div>

            {credenciales && (
                <>
                    <FormField
                        component={Input}
                        name="usuario"
                        label="Usuario"
                        placeholder="Usuario"
                    />

                    <FormField
                        component={Input}
                        name="contraseña"
                        label="Contraseña"
                        placeholder="Contraseña"
                    />
                </>
            )}
        </>
    );
};
