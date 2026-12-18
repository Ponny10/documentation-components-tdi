const corruptedHeaders: Record<string, string> = {
    'Descripci\u00C3\u00B3n': 'Descripci\u00F3n',
    'Descripci\u00C3\u0192\u00C2\u00B3n': 'Descripci\u00F3n',
    'C\u00C3\u00B3digo': 'C\u00F3digo',
    'C\u00C3\u0192\u00C2\u00B3digo': 'C\u00F3digo',
    'Usuario Cre\u00C3\u00B3': 'Usuario Cre\u00F3',
    'Usuario Cre\u00C3\u0192\u00C2\u00B3': 'Usuario Cre\u00F3',
    'Usuario Cre\u00C3\u00B3 (Id)': 'Usuario Cre\u00F3 (Id)',
    'Usuario Cre\u00C3\u0192\u00C2\u00B3 (Id)': 'Usuario Cre\u00F3 (Id)',
    'Fecha Creaci\u00C3\u00B3n': 'Fecha Creaci\u00F3n',
    'Fecha Creaci\u00C3\u0192\u00C2\u00B3n': 'Fecha Creaci\u00F3n',
    'Usuario Modific\u00C3\u00B3': 'Usuario Modific\u00F3',
    'Usuario Modific\u00C3\u0192\u00C2\u00B3': 'Usuario Modific\u00F3',
    'Usuario Modific\u00C3\u00B3 (Id)': 'Usuario Modific\u00F3 (Id)',
    'Usuario Modific\u00C3\u0192\u00C2\u00B3 (Id)': 'Usuario Modific\u00F3 (Id)',
    'Fecha Modificaci\u00C3\u00B3n': 'Fecha Modificaci\u00F3n',
    'Fecha Modificaci\u00C3\u0192\u00C2\u00B3n': 'Fecha Modificaci\u00F3n',
    'Desviaci\u00C3\u00B3n est\u00C3\u00A1ndar': 'Desviaci\u00F3n est\u00E1ndar',
    'Desviaci\u00C3\u0192\u00C2\u00B3n est\u00C3\u0192\u00C2\u00A1ndar': 'Desviaci\u00F3n est\u00E1ndar',
};

export const normalizeColumnHeader = (header: string) =>
    corruptedHeaders[header] ?? header;
