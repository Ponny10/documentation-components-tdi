const keyOrderDonador = [
    'donadorId',
    'clave',
    'curp',
    'nombre',
    'apPaterno',
    'apMaterno',
    'fechaNacimiento',
];

const keyMapDonador: Record<string, string> = {
    donadorId: 'ID',
    nombre: 'Nombre',
    apPaterno: 'Primer Apellido',
    apMaterno: 'Segundo Apellido',
    clave: 'Clave',
    curp: 'CURP',
    fechaNacimiento: 'Fecha de Nacimiento',
};

const keyOrderPaciente = [
    'pacienteId',
    'clave',
    'nombre',
    'apPaterno',
    'apMaterno',
    'curp',
    'fechaNacimiento',
];

const keyMapPaciente: Record<string, string> = {
    pacienteId: 'ID',
    clave: 'Clave',
    nombre: 'Nombre',
    apPaterno: 'Primer Apellido',
    apMaterno: 'Segundo Apellido',
    curp: 'CURP',
    fechaNacimiento: 'Fecha de Nacimiento',
};

export { keyOrderDonador, keyMapDonador, keyMapPaciente, keyOrderPaciente };
