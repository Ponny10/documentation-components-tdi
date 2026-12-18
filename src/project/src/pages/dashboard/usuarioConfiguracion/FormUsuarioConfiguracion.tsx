import { useEffect } from 'react';

import { zodResolver } from '@hookform/resolvers/zod';
import { useDispatch, useSelector } from 'react-redux';
import { useForm } from 'react-hook-form';
import type z from 'zod';

import { actions } from 'store/slices';
import { FormField } from 'components/Form/FormField';
import { SelectConBusqueda } from 'components/Select/SelectConBusqueda';
import Button from 'components/Button';
import Checkbox from 'components/CheckBox';
import Form from 'components/Form';
import type { _FormUsuarioConfiguracionProps } from 'models/general/usuarioConfiguracion';
import type { RootState } from 'store/index';
import {
    schemaUsuarioConfiguracion,
    type _SchemaUsuarioConfiguracion,
} from './schemaUsuarioConfiguracion';

export const FormUsuarioConfiguracion = ({ onClose, catalog }: _FormUsuarioConfiguracionProps) => {
    const dispatch = useDispatch();

    const methods = useForm<
        z.input<typeof schemaUsuarioConfiguracion>,
        unknown,
        _SchemaUsuarioConfiguracion
    >({
        resolver: zodResolver(schemaUsuarioConfiguracion),
        defaultValues: {
            perfilFk: catalog?.perfilFk,
            activo: catalog?.activo ? 1 : 0,
        },
    });
    const { perfilCombo } = useSelector((state: RootState) => state.dashboard.perfil);

    useEffect(() => {
        dispatch(actions.dashboard.perfil.getCombo());
    }, [dispatch]);

    useEffect(() => {
        if (perfilCombo) {
            methods.reset({
                perfilFk: catalog?.perfilFk,
                activo: catalog?.activo ? 1 : 0,
            });
        }
    }, [catalog?.activo, catalog?.perfilFk, methods, perfilCombo]);

    const onSubmit = (data: _SchemaUsuarioConfiguracion) => {
        if (catalog) {
            dispatch(
                actions.dashboard.usuarioConfiguracion.updateUsuarioConfiguracion({
                    catalogItemId: catalog.usuariosInternoId,
                    ...data,
                }),
            );
            onClose();
        }
    };

    return (
        <Form methods={methods} onSubmit={onSubmit}>
            <div className="grid grid-cols-1 md:grid-cols-4 auto-rows-auto gap-2 mt-0">
                <FormField
                    component={SelectConBusqueda}
                    name="perfilFk"
                    label="Perfil"
                    options={
                        perfilCombo
                            ? perfilCombo.map(({ descripcion, id }) => ({
                                  label: descripcion,
                                  value: id,
                              }))
                            : []
                    }
                    placeholder="Perfil"
                />
                <FormField component={Checkbox} name="activo" label="Activo" />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-1 auto-rows-auto gap-2 mt-0"></div>

            <div className="flex justify-end mt-4">
                <Button
                    text="Guardar"
                    onClick={methods.handleSubmit(onSubmit)}
                    className="min-w-28"
                />
            </div>
        </Form>
    );
};
