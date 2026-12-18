import { useDispatch } from 'react-redux';

import { actions } from 'store/slices';
import Checkbox from 'components/CheckBox';
import { Text } from 'components/Text';
import type { _MenuItem } from 'models/seguridad/permisos';

type _MenuNodeProps = {
    item: _MenuItem;
    isSuperAdmin: boolean;
    menu: _MenuItem[];
};

export const MenuNode = ({ isSuperAdmin, item, menu }: _MenuNodeProps) => {
    const dispatch = useDispatch();

    const toggle = (field: 'isView' | 'isActive') => {
        dispatch(
            actions.seguridad.permisos.togglePermiso({
                menuId: item.menuId,
                field,
            }),
        );
    };

    return (
        <div className="mb-2">
            <div className="flex justify-between items-center gap-2">
                <div
                    className={`flex flex-row w-full justify-between rounded-full ${item.items.length === 0 && 'bg-base-200 p-2'}`}>
                    <Text className={`font-semibold w-60 text-base-700 `} custom>
                        {item.nombre}
                    </Text>
                    {item.items.length > 0 ? (
                        <></>
                    ) : (
                        <Text className="flex items-center text-sm text-base-700 gap-2" custom>
                            <Checkbox
                                name={`${item.menuId}`}
                                className={`to-base-700`}
                                checked={item.isActive}
                                onChange={() => (isSuperAdmin ? {} : toggle('isActive'))}
                                disabled={isSuperAdmin ? true : !item.isView}
                            />
                            Activo
                        </Text>
                    )}
                </div>
            </div>

            {item.items?.length > 0 && (
                <ul style={{ marginLeft: 12 }}>
                    {item.items.map((child) => (
                        <MenuNode
                            key={child.menuId}
                            item={child}
                            menu={menu}
                            isSuperAdmin={isSuperAdmin}
                        />
                    ))}
                </ul>
            )}
        </div>
    );
};
