const keyOrder = [
    'lugareAtencionId',
    'clave',
    'claveCPIM',
    'claveLOINC',
    'descripcion',
    'usuarioCreoFk',
    'fechaCreo',
    'usuarioModificoFk',
    'fechaModifico',
];

const keyMap: Record<string, string> = {
    lugareAtencionId: 'Id',
    clave: 'Clave',
    claveCPIM: 'Clave Cpim',
    claveLOINC: 'Clave Loinc',
    descripcion: 'Descripcion',
    usuarioCreoFk: 'Usuario Creo',
    fechaCreo: 'Fecha Creo',
    usuarioModificoFk: 'Usuario Modifico',
    fechaModifico: 'Fecha Modifico',
};

export { keyOrder, keyMap };
