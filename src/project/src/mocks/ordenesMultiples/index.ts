export const ORDEN_MULTIPLES = {
    Info: {
        count: 0,
        pages: 0,
        currentPage: 0,
        pageSize: 0,
        next: 'string',
        prev: 'string',
    },
    Data: {
        Info: {
            OrdenId: 1,
            Folio: 2132131311,
            PacienteId: 1,
            Paciente: 1,
            UnidadNegocioId: 1,
            UnidadNegocio: 'Hospital Central',
        },
        Estudios: [
            {
                EstudioId: 1,
                Descripcion: 'SERLOGOGIA',
                Analito: [
                    {
                        AnalitoId: 1,
                        Descripcion: 'CHA',
                        Resultado: {
                            ResultadoId: 1231,
                            ColorHex: '#00FF00',
                            Value: '1.2',
                            isValid: true,
                        },
                    },
                    {
                        AnalitoId: 2,
                        Descripcion: 'HBSAG',
                        Resultado: {
                            ResultadoId: 1231,
                            ColorHex: '#00FF00',
                            Value: '1.2',
                            isValid: true,
                        },
                    },
                ],
            },
        ],
    },
    metadata: {
        vista: {
            id: 1,
            nombre: 'OrdenesMultiples',
        },
    },
};

export type _Simbolo = {
    umbralResultadoId: number;
    descripcion: string;
    colorHex: string;
};

type _Simbologia = {
    casilla: {
        id: number;
        data: _Simbolo[];
    };
    letra: {
        id: number;
        data: _Simbolo[];
    };
};

export const SIMBOLOGIA: _Simbologia = {
    casilla: {
        id: 1,
        data: [
            {
                umbralResultadoId: 1,
                descripcion: 'Dentro del rango / no reactivo',
                colorHex: '#00FF00',
            },
            {
                umbralResultadoId: 2,
                descripcion: 'Fuera del rango / reactivo',
                colorHex: '#E63946',
            },
            {
                umbralResultadoId: 3,
                descripcion: 'Zona gris',
                colorHex: '#D3D3D3',
            },
        ],
    },
    letra: {
        id: 2,
        data: [
            {
                umbralResultadoId: 1,
                descripcion: 'No valido',
                colorHex: '#D3D3D3',
            },
            {
                umbralResultadoId: 2,
                descripcion: 'Valido',
                colorHex: '#00FF',
            },
        ],
    },
};
