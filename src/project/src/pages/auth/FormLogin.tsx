import { useState } from 'react';

import { useDispatch, useSelector } from 'react-redux';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';

import { authActions } from 'store/slices/auth';
import { FormField } from 'components/Form/FormField';
import { type _SchemaLogin, loginSchema } from 'pages/auth/schemaAuth';
import Button from 'components/Button';
import Form from 'components/Form';
import { Input } from 'components/Input';
import { Svg } from 'components/Svg';
import type { RootState } from 'store/index';

export default function FormLogin() {
    const dispatch = useDispatch();
    const isLoading = useSelector((state: RootState) => state.auth.log.isLoading);

    const [showPassword, setShowPassword] = useState(false);

    const methods = useForm<_SchemaLogin>({
        resolver: zodResolver(loginSchema),
        defaultValues: {
            password: '',
            user: '',
        },
    });

    const onSubmit = (data: _SchemaLogin) => {
        if (isLoading) return;

        dispatch(authActions.log.signIn(data));
    };

    return (
        <Form methods={methods} onSubmit={(data: _SchemaLogin) => onSubmit(data)}>
            <div className="grid grid-cols-1 auto-rows-auto gap-2">
                <FormField name="user" label="Usuario" component={Input} placeholder="Usuario" />
                <FormField
                    component={Input}
                    label="Contraseña"
                    name="password"
                    rightIcon={
                        <Svg
                            className="text-base-700"
                            name={showPassword ? 'eye_slash' : 'eye'}
                            onClick={(e) => {
                                e?.preventDefault();
                                setShowPassword(!showPassword);
                            }}
                        />
                    }
                    placeholder="Contraseña"
                    type={showPassword ? 'text' : 'password'}
                />
            </div>
            <Button
                className="w-full text-base-300 bg-base-700 hover:bg-base-500 hover:text-base-200 hover:cursor-pointer"
                disabled={isLoading}
                text={isLoading ? 'Iniciando sesion...' : 'Ingresar'}
                typeButton="custom"
                type="submit"
            />
        </Form>
    );
}
