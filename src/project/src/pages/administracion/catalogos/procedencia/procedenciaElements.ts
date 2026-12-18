const keyOrder = [
    'procedenciaId',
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
    procedenciaId: 'Id',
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
