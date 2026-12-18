import { MenuNode } from './MenuNode';
import type { _MenuResponse } from 'models/seguridad/permisos';

export const MenuTree = ({ data: { permissions, isSuperAdmin } }: _MenuResponse) => {
    return (
        <div className="columns-[24rem] gap-2 p-2">
            {permissions.map((item) => (
                <div
                    key={item.menuId}
                    className="mb-2 break-inside-avoid rounded-lg border border-base-200 bg-white p-2 shadow-sm transition-shadow hover:shadow-md">
                    <MenuNode item={item} menu={permissions} isSuperAdmin={isSuperAdmin} />
                </div>
            ))}
        </div>
    );
};
