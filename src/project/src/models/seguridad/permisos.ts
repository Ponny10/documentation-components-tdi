export type _MenuItem = {
    id: number;
    menuId: number;
    nombre: string;
    isView: boolean;
    isActive: boolean;
    items: _MenuItem[];
};

export type _MenuResponse = {
    data: Data;
};

export type Data = {
    permissions: _MenuItem[];
    isSuperAdmin: boolean;
};

export type _Perfiles = {
    id: number;
    descripcion: string;
};

export type _SavePermisos = {
    idPerfil: number;
    permisos: _MenuItem[];
};

export type _PermisosState = {
    menu: _MenuResponse;
    menuCambios: _MenuItem[];
    menuReferencia: _MenuItem[];
    perfiles: _Perfiles[] | null;
};
