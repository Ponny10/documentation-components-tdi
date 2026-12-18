import { useEffect, useRef, useState } from 'react';

import { useDispatch, useSelector } from 'react-redux';

import { actions } from 'store/slices';
import Button from 'components/Button';
import { Text } from 'components/Text';
import type { RootState } from 'store/index';
import { Image } from 'components/Image';

export const ProfileMenu = () => {
    const { showHelpModal } = useSelector((state: RootState) => state.general);
    const { user, empresaLogin } = useSelector((state: RootState) => state.auth.log);
    const [openMenuProfile, setOpenMenuProfile] = useState(false);
    const menuRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
                setOpenMenuProfile(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    const dispatch = useDispatch();

    return (
        <div
            ref={menuRef}
            className="hover:bg-base-300/60 hover:transition-colors hover:ease-in-out hover:duration-200 relative z-10">
            <div
                className="flex flex-row items-center cursor-pointer"
                onClick={() => {
                    setOpenMenuProfile(!openMenuProfile);
                }}>
                <Image
                    src={empresaLogin.image}
                    className="w-8 h-8 shrink-0 rounded-sm object-contain"
                    alt="Logo empresa"
                />
                <Text
                    className="text-end text-xs text-base-700 font-medium"
                    custom
                    text={`${user.usuario.nombre.toUpperCase()} ${user.usuario.apPaterno.toUpperCase()} ${user.usuario.apMaterno.toUpperCase()}`}
                />
            </div>

            {/* Dropdown */}
            {openMenuProfile && (
                <div className="absolute right-0 mt-0 min-w-60 bg-white shadow-lg border border-base-200 z-10 ">
                    <ul className="p-2 text-sm text-base-700 [&>li]:p-1 [&>li:hover]:bg-gradient-to-r [&>li:hover]:from-base-200/70 [&>li:hover]:to-base-150/50 [&>li:hover]:scale-105 [&>li:hover]:transition-all [&>li:hover]:duration-300 [&>li:hover]:shadow-md">
                        <li>
                            <Button
                                onClick={() => {
                                    dispatch(
                                        actions.dashboard.tabs.addTab({
                                            label: 'Perfil',
                                            path: 'seguridad/permisosperfil',
                                        }),
                                    );
                                    setOpenMenuProfile(!openMenuProfile);
                                }}
                                svgName="person"
                                svgPosition="left"
                                svgSize={20}
                                typeButton="custom">
                                <Text text="Perfil" className="text-base-700 text-sm" custom />
                            </Button>
                        </li>
                        {/* <li>
                            <Button
                                onClick={() => {
                                    dispatch(
                                        actions.dashboard.tabs.addTab({
                                            label: 'Irradiaciones',
                                            path: 'administracion/catalogos/irradiaciones',
                                        }),
                                    );
                                    setOpenMenuProfile(false);
                                }}
                                svgName="ui_checks_grid"
                                svgPosition="left"
                                svgSize={20}
                                typeButton="custom">
                                <Text
                                    text="Irradiaciones"
                                    className="text-base-700 text-sm"
                                    custom
                                />
                            </Button>
                        </li> */}
                        {/* <li>
                            <Button
                                onClick={() => {
                                    dispatch(
                                        actions.dashboard.tabs.addTab({
                                            label: 'Irradiación',
                                            path: 'bancodesangre/irradiacion',
                                        }),
                                    );
                                    setOpenMenuProfile(false);
                                }}
                                svgName="ui_checks_grid"
                                svgPosition="left"
                                svgSize={20}
                                typeButton="custom">
                                <Text text="Irradiación" className="text-base-700 text-sm" custom />
                            </Button>
                        </li> */}
                        {/* <li>
                            <Button
                                onClick={() => {
                                    dispatch(
                                        actions.dashboard.tabs.addTab({
                                            label: 'Congelamiento',
                                            path: 'bancodesangre/congelamiento',
                                        }),
                                    );
                                    setOpenMenuProfile(false);
                                }}
                                svgName="ui_checks_grid"
                                svgPosition="left"
                                svgSize={20}
                                typeButton="custom">
                                <Text
                                    text="Congelamiento"
                                    className="text-base-700 text-sm"
                                    custom
                                />
                            </Button>
                        </li> */}
                        {/* <li>
                            <Button
                                onClick={() => {
                                    dispatch(
                                        actions.dashboard.tabs.addTab({
                                            label: 'Sangre reconstituida',
                                            path: 'bancodesangre/sangrereconstituida',
                                        }),
                                    );
                                    setOpenMenuProfile(false);
                                }}
                                svgName="ui_checks_grid"
                                svgPosition="left"
                                svgSize={20}
                                typeButton="custom">
                                <Text
                                    text="Sangre reconstituida"
                                    className="text-base-700 text-sm"
                                    custom
                                />
                            </Button>
                        </li> */}
                        <li>
                            <Button
                                onClick={() => {
                                    dispatch(
                                        actions.dashboard.tabs.addTab({
                                            label: 'Configuración Impresiones',
                                            path: 'configuracion/impresiones',
                                        }),
                                    );
                                    setOpenMenuProfile(!openMenuProfile);
                                }}
                                svgName="printer"
                                svgPosition="left"
                                svgSize={20}
                                typeButton="custom">
                                <Text
                                    text="Configuración Impresoras"
                                    className="text-base-700 text-sm"
                                    custom
                                />
                            </Button>
                        </li>
                        {/* <li>
                            <Button
                                onClick={() => {
                                    dispatch(
                                        actions.dashboard.tabs.addTab({
                                            label: 'Canva',
                                            path: 'inicio/canva',
                                        }),
                                    );
                                    setOpenMenuProfile(!openMenuProfile);
                                }}
                                svgName="ui_checks_grid"
                                svgPosition="left"
                                svgSize={20}
                                typeButton="custom">
                                <Text
                                    text="Canva (firma)"
                                    className="text-base-700 text-sm"
                                    custom
                                />
                            </Button>
                        </li> */}
                        {/* <li>
                            <Button
                                onClick={() => {
                                    dispatch(
                                        actions.dashboard.tabs.addTab({
                                            label: 'Iconos',
                                            path: 'icons',
                                        }),
                                    );
                                    setOpenMenuProfile(!openMenuProfile);
                                }}
                                svgName="ui_checks_grid"
                                svgPosition="left"
                                svgSize={20}
                                typeButton="custom">
                                <Text
                                    text="CIBank Iconos"
                                    className="text-base-700 text-sm"
                                    custom
                                />
                            </Button>
                        </li> */}
                        {showHelpModal && (
                            <li>
                                <Button
                                    onClick={() => {
                                        dispatch(actions.general.setShowHelpModal(!showHelpModal));
                                        setOpenMenuProfile(false);
                                    }}
                                    svgName="chat_dots"
                                    svgPosition="left"
                                    svgSize={20}
                                    typeButton="custom">
                                    <Text text="Ayuda" className="text-base-700 text-sm" custom />
                                </Button>
                            </li>
                        )}
                        <li>
                            <Button
                                className="text-red-700"
                                onClick={() => {
                                    dispatch(actions.auth.log.signOut());
                                    setOpenMenuProfile(!openMenuProfile);
                                }}
                                svgName="box_arrow_left"
                                svgPosition="left"
                                svgSize={20}
                                typeButton="custom">
                                <Text text="Salir" className="text-sm" custom />
                            </Button>
                        </li>
                    </ul>
                </div>
            )}
        </div>
    );
};
