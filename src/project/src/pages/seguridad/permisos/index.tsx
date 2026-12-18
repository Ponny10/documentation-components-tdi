import { useEffect, useState } from 'react';

import { useDispatch, useSelector } from 'react-redux';

import { actions } from 'store/slices';
import { PermisosPage } from './PermisosPage';
import { SelectConBusqueda } from 'components/Select/SelectConBusqueda';
import { Text } from 'components/Text';
import type { RootState } from 'store/index';

const Permisos = () => {
    const dispatch = useDispatch();

    const { perfiles, menu, menuCambios } = useSelector(
        (state: RootState) => state.seguridad.permisos,
    );

    const [idPerfil, setIdPerfil] = useState<number | null>(null);

    useEffect(() => {
        dispatch(actions.seguridad.permisos.getPerfiles());

        return () => {
            dispatch(actions.seguridad.permisos.resetMenuCambios());
        };
    }, [dispatch]);

    useEffect(() => {
        if (idPerfil) {
            dispatch(actions.seguridad.permisos.getPermisos(idPerfil));
        }
    }, [dispatch, idPerfil]);

    return (
        <div className="flex h-full min-h-0 flex-col gap-2 overflow-hidden bg-base-50 p-1">
            <section className="flex flex-col gap-2 rounded-sm border border-base-200 bg-white p-2 shadow-sm sm:flex-row sm:items-end sm:justify-between">
                <div>
                    <Text
                        className="text-sm font-semibold text-base-700"
                        custom
                        text="Perfil a configurar"
                    />
                    <Text
                        className="text-sm font-light text-base-700"
                        custom
                        text="Selecciona un perfil para consultar y editar sus permisos."
                    />
                </div>
                <SelectConBusqueda
                    name="idPerfil"
                    options={
                        perfiles
                            ? perfiles.map((value) => ({
                                  label: value.descripcion,
                                  value: value.id,
                              }))
                            : []
                    }
                    onChange={(idPerfil) => setIdPerfil(idPerfil as number)}
                    placeholder="Selecciona un perfil"
                    label="Perfil"
                    value={idPerfil ?? undefined}
                    width={280}
                />
            </section>

            <section className="flex min-h-0 flex-1 flex-col overflow-hidden rounded-lg border border-base-200 bg-white shadow-sm">
                <div className="flex shrink-0 items-center justify-between border-b border-base-200 bg-base-50/70 px-4 py-3">
                    <div>
                        <Text
                            className="text-sm font-semibold text-base-700"
                            custom
                            text="Módulos y acciones"
                        />
                        <Text
                            className="text-sm font-light text-base-700"
                            custom
                            text="Activa las opciones que este perfil podrá utilizar."
                        />
                    </div>
                </div>
                <div className="min-h-0 flex-1 overflow-y-auto">
                    <PermisosPage menus={menu} menuCambios={menuCambios} idPerfil={idPerfil} />
                </div>
            </section>
        </div>
    );
};

export default Permisos;
