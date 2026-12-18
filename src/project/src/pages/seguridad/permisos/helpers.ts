import type { _MenuItem, _PermisosState } from 'models/seguridad/permisos';

//* Helper para buscar item original
export const findNodeByMenuId = (nodes: _MenuItem[], menuId: number): _MenuItem | null => {
    for (const node of nodes) {
        if (node.menuId === menuId) return node;

        if (node.items?.length) {
            const found = findNodeByMenuId(node.items, menuId);
            if (found) return found;
        }
    }
    return null;
};

//* Helper para manejar el arreglo de cambios
export const updateChanges = (state: _PermisosState, modifiedNode: _MenuItem) => {
    const original = findNodeByMenuId(state.menuReferencia, modifiedNode.menuId);

    if (!original) return;

    const isSame =
        original.isView === modifiedNode.isView && original.isActive === modifiedNode.isActive;

    const index = state.menuCambios.findIndex((item) => item.menuId === modifiedNode.menuId);

    if (isSame && index !== -1) {
        //* volvió al estado original → quitar
        state.menuCambios.splice(index, 1);
    }

    if (!isSame && index === -1) {
        //* nuevo cambio
        state.menuCambios.push({
            id: modifiedNode.id,
            menuId: modifiedNode.menuId,
            isActive: modifiedNode.isActive,
        } as _MenuItem);
    }

    if (!isSame && index !== -1) {
        //* actualizar cambio existente
        state.menuCambios[index] = {
            ...state.menuCambios[index],
            isView: modifiedNode.isView,
            isActive: modifiedNode.isActive,
        };
    }
};

export const toggleNode = (
    nodes: _MenuItem[],
    targetMenuId: number,
    field: 'isView' | 'isActive',
): _MenuItem | null => {
    for (const node of nodes) {
        //* Nodo encontrado
        if (node.menuId === targetMenuId) {
            const newValue = !node[field];
            node[field] = newValue;
            //* regla: si no es visible, no puede estar activo
            if (field === 'isView' && !newValue) {
                node.isActive = false;
            }
            //* regla: padre a hijos
            if (node.items?.length) {
                node.items.forEach((child) => {
                    child[field] = newValue;

                    if (field === 'isView' && !newValue) {
                        child.isActive = false;
                    }
                });
            }
            return node; //* detenemos la búsqueda
        }
        //* Buscar en hijos
        if (node.items?.length) {
            const found = toggleNode(node.items, targetMenuId, field);
            if (found) return found;
        }
    }
    return null;
};
