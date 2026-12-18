import { actions } from 'store/slices';
import { MenuTree } from './MenuTree';
import { useDispatch } from 'react-redux';
import Button from 'components/Button';
import type { _MenuItem, _MenuResponse } from 'models/seguridad/permisos';

type _PermisosProps = {
    menus: _MenuResponse;
    menuCambios: _MenuItem[];
    idPerfil: number | null;
};

export const PermisosPage = ({ menus, menuCambios, idPerfil }: _PermisosProps) => {
    const dispatch = useDispatch();
    return (
        <div className="flex min-h-full flex-col pb-2">
            <div className="flex-1">
                {menus.data.permissions.length > 0 && <MenuTree {...menus} />}
            </div>
            {menuCambios.length > 0 && (
                <div className="sticky bottom-0 z-10 flex shrink-0 justify-end border-t border-base-100 bg-base-100 px-4 py-3 shadow-[0_-4px_10px_rgba(0,0,0,0.04)]">
                    <Button
                        disabled={menuCambios.length === 0}
                        onClick={() =>
                            idPerfil &&
                            dispatch(
                                actions.seguridad.permisos.savePermisos({
                                    idPerfil,
                                    permisos: menuCambios,
                                }),
                            )
                        }
                        text="Guardar cambios"
                        typeButton="success"
                    />
                </div>
            )}
        </div>
    );
};
