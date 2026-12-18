import { useEffect, useState } from 'react';

import { useDispatch, useSelector } from 'react-redux';

import { actions } from 'store/slices';
import { Image } from 'components/Image';
import { Loading } from 'components/Loading';
import { ModalPerfilUsuario } from './ModalChangePassword';
import { Svg } from 'components/Svg';
import { Text } from 'components/Text';
import Button from 'components/Button';
import type { _PerfilUsuario } from 'models/general/perfilUsuario';
import type { RootState } from 'store/index';

export const PerfilUsuario = () => {
    const dispatch = useDispatch();
    const [open, setOpen] = useState(false);

    const usuario: _PerfilUsuario | null = useSelector(
        (state: RootState) => state.dashboard.perfilUsuario.response,
    );
    const { empresaLogin } = useSelector((state: RootState) => state.auth.log);

    useEffect(() => {
        dispatch(actions.dashboard.perfilUsuario.getUsuarioByToken());
        return () => {
            dispatch(actions.dashboard.perfilUsuario.cerrarModal(false));
        };
    }, [dispatch]);

    console.log('ShowOpenModal = ', open);

    if (!usuario) {
        return (
            <div className="flex h-full items-center justify-center py-6">
                <Loading size={40} className="text-base-600" text="Cargando perfil..." />
            </div>
        );
    }

    const nombreCompleto = [usuario.nombre, usuario.apPaterno, usuario.apMaterno]
        .filter(Boolean)
        .join(' ');
    const iniciales = `${usuario.nombre.charAt(0)}${usuario.apPaterno.charAt(0)}`.toUpperCase();
    const informacionPersonal = [
        { label: 'Nombre(s)', value: usuario.nombre },
        { label: 'Primer apellido', value: usuario.apPaterno },
        { label: 'Segundo apellido', value: usuario.apMaterno },
        { label: 'Cédula profesional', value: usuario.cedulaProfesional },
        { label: 'Correo electrónico', value: usuario.email },
        { label: 'Teléfono', value: usuario.telefono },
    ];
    const informacionLaboral = [
        { label: 'Perfil', value: usuario.perfil },
        { label: 'Personal médico', value: usuario.esMedico ? 'Sí' : 'No' },
        { label: 'Matrícula', value: usuario.matricula },
        { label: 'Turno', value: usuario.turno },
        { label: 'Unidad médica', value: usuario.unidad },
        { label: 'Clave de usuario', value: usuario.clave },
    ];

    return (
        <>
            <div className="flex-1 h-full bg-white overflow-auto">
                <div className="flex flex-col">
                    <section className="relative rounded-md bg-base-50 p-2 text-base-700 shadow-md mb-2">
                        <div className="relative flex flex-row items-center gap-2">
                            <div className="flex items-center justify-center overflow-hidden rounded-md">
                                {empresaLogin.image ? (
                                    <Image
                                        src={empresaLogin.image}
                                        alt={`Identidad visual de ${empresaLogin.nombreComercial}`}
                                        className="h-full w-full object-contain p-2"
                                    />
                                ) : (
                                    <span className="flex items-center text-3xl font-bold text-base-700 w-36 text-center border-2 rounded-md h-36 justify-center">
                                        {iniciales}
                                    </span>
                                )}
                            </div>

                            <div className="flex flex-1 flex-col items-center text-center">
                                <Text
                                    className="text-base-700 font-medium text-4xl"
                                    custom
                                    text={nombreCompleto}
                                />
                                <div className="flex flex-row mt-4 gap-2">
                                    <Text
                                        className="text-base-700 font-medium text-sm"
                                        custom
                                        text="Unidad:"
                                    />
                                    <Text
                                        className="text-base-700 text-sm"
                                        custom
                                        text={usuario.unidad}
                                    />
                                </div>
                            </div>

                            <Button
                                text="Cambiar contraseña"
                                svgName="key"
                                svgSize={16}
                                size="md"
                                typeButton="custom"
                                className="shrink-0 bg-white px-4 text-base-700 shadow-sm cursor-pointer hover:bg-base-100"
                                onClick={() => setOpen(true)}
                            />
                        </div>
                    </section>

                    <div className="grid grid-cols-1 gap-2 mb-2">
                        <section className="rounded-md border border-base-200 bg-white p-2 shadow-sm">
                            <div className="mb-5 flex items-center gap-2 border-b border-base-200 pb-2">
                                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-base-100 text-base-700">
                                    <Svg name="person" size={20} clickable={false} />
                                </span>
                                <div>
                                    <Text
                                        className="text-base-700 font-medium text-sm"
                                        custom
                                        text="Información personal"
                                    />
                                    <Text
                                        className="text-base-700 text-xs"
                                        custom
                                        text="Datos de contacto e identificación"
                                    />
                                </div>
                            </div>

                            <dl className="grid grid-cols-1 gap-2 sm:grid-cols-3">
                                {informacionPersonal.map(({ label, value }) => (
                                    <div
                                        key={label}
                                        className="rounded-md border border-base-100 bg-base-50/70 px-4 py-3">
                                        <dt className="text-xs font-medium uppercase tracking-wide text-base-500">
                                            {label}
                                        </dt>
                                        <dd className="mt-1 break-words text-sm font-medium text-base-700">
                                            {value}
                                        </dd>
                                    </div>
                                ))}
                            </dl>
                        </section>

                        <section className="rounded-md border border-base-200 bg-white p-2 shadow-sm">
                            <div className="mb-5 flex items-center gap-2 border-b border-base-200 pb-2">
                                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-base-100 text-base-700">
                                    <Svg name="user_key" size={20} clickable={false} />
                                </span>
                                <div>
                                    <Text
                                        className="text-base-700 font-medium text-sm"
                                        custom
                                        text="Acceso y organización"
                                    />
                                    <Text
                                        className="text-base-700 text-xs"
                                        custom
                                        text="Asignación dentro del sistema"
                                    />
                                </div>
                            </div>

                            <dl className="grid grid-cols-1 gap-2 sm:grid-cols-3">
                                {informacionLaboral.map(({ label, value }) => (
                                    <div
                                        key={label}
                                        className="rounded-xl border border-base-100 bg-base-50/70 px-4 py-3">
                                        <dt className="text-xs font-medium uppercase tracking-wide text-base-500">
                                            {label}
                                        </dt>
                                        <dd className="mt-1 break-words text-sm font-medium text-base-700">
                                            {value}
                                        </dd>
                                    </div>
                                ))}
                            </dl>
                        </section>
                    </div>

                    <div className="flex flex-row justify-between rounded-md border border-base-200 bg-white p-2 shadow-sm">
                        <Text
                            className="text-base-700 font-medium text-sm"
                            custom
                            text={`Cuenta creada: ${usuario.fechaCreo}`}
                        />
                        <Text
                            className="text-base-700 text-xs"
                            custom
                            text={`Usuario: ${usuario.clave}`}
                        />
                    </div>
                </div>
            </div>
            <ModalPerfilUsuario isOpenModal={open} onCloseModal={() => setOpen(false)} />
        </>
    );
};
