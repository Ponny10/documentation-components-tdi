import { zodResolver } from '@hookform/resolvers/zod';

import { useForm } from 'react-hook-form';
import { useDispatch, useSelector } from 'react-redux';

import { actions, type RootState } from 'store/slices';
import { FormField } from 'components/Form/FormField';
import Form from 'components/Form';
import { Input } from 'components/Input';
import { schemaPerfilUsuario, type _SchemaPerfilUsuario } from './schemaPerfilUsuario';
import type { _FormPerfilUsuarioProps } from 'models/general/perfilUsuario';
import Button from 'components/Button';
import { useEffect } from 'react';

export const FormPerfilUsuario = ({ onClose }: _FormPerfilUsuarioProps) => {
    const dispatch = useDispatch();
    const { cerrarModal } = useSelector((state: RootState) => state.dashboard.perfilUsuario);

    useEffect(() => {
        if (!cerrarModal) return;
        onClose();
        dispatch(actions.dashboard.perfilUsuario.cerrarModal(false));
    }, [cerrarModal, dispatch, onClose]);

    const methods = useForm<_SchemaPerfilUsuario>({
        resolver: zodResolver(schemaPerfilUsuario),
    });

    const onSubmit = (data: _SchemaPerfilUsuario) => {
        dispatch(actions.dashboard.perfilUsuario.verificarContrasenia(data));
    };

    return (
        <Form methods={methods} onSubmit={onSubmit}>
            <FormField
                component={Input}
                name="contraseñaAnterior"
                label="Contraseña actual"
                type="password"
            />

            <FormField
                component={Input}
                name="contraseñaNueva"
                label="Nueva contraseña"
                type="password"
            />

            <FormField
                component={Input}
                name="contraseñaNuevaConfirmacion"
                label="Confirmar contraseña"
                type="password"
            />

            <div className="flex justify-end mt-4">
                <Button text={'Guardar'} type="submit" className="min-w-28" />
            </div>
        </Form>
    );
};
